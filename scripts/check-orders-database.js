const { createClient } = require('@supabase/supabase-js')

// Supabase configuration
const supabaseUrl = 'https://aizgswoelfdkhyosgvzu.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFpemdzd29lbGZka2h5b3Nndnp1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTA1NTIyNSwiZXhwIjoyMDcwNjMxMjI1fQ.gLnsyAhR8VSjbe37LdEHuFBGNDufqC4jZ9X3UOSNuGc'

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function checkOrdersDatabase() {
  try {
    console.log('🔍 Checking orders database setup...')

    // Check if orders table exists
    console.log('\n📋 Checking orders table...')
    const { data: ordersData, error: ordersError } = await supabase
      .from('orders')
      .select('*')
      .limit(1)

    if (ordersError) {
      console.log('❌ Orders table error:', ordersError.message)
      if (ordersError.message.includes('does not exist')) {
        console.log('💡 Orders table does not exist. You need to create it.')
        console.log('   Run the following SQL in your Supabase SQL Editor:')
        console.log(`
-- Create orders table
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  order_id VARCHAR(255) UNIQUE NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  customer_email VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(50),
  customer_city VARCHAR(100),
  customer_state VARCHAR(100),
  customer_zip_code VARCHAR(20),
  customer_address TEXT,
  total_amount DECIMAL(10,2) NOT NULL,
  payment_option VARCHAR(50),
  payment_status VARCHAR(50) DEFAULT 'pending',
  order_status VARCHAR(50) DEFAULT 'processing',
  receipt_url TEXT,
  receipt_file_name VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
        `)
      }
    } else {
      console.log('✅ Orders table exists and is accessible')
    }

    // Check if order_items table exists
    console.log('\n📦 Checking order_items table...')
    const { data: orderItemsData, error: orderItemsError } = await supabase
      .from('order_items')
      .select('*')
      .limit(1)

    if (orderItemsError) {
      console.log('❌ Order items table error:', orderItemsError.message)
      if (orderItemsError.message.includes('does not exist')) {
        console.log('💡 Order items table does not exist. You need to create it.')
        console.log('   Run the following SQL in your Supabase SQL Editor:')
        console.log(`
-- Create order_items table
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
        `)
      }
    } else {
      console.log('✅ Order items table exists and is accessible')
    }

    // Check if products table exists and get available products
    console.log('\n🛍️ Checking products table...')
    const { data: productsData, error: productsError } = await supabase
      .from('products')
      .select('id, name, price')
      .limit(10)

    if (productsError) {
      console.log('❌ Products table error:', productsError.message)
      if (productsError.message.includes('does not exist')) {
        console.log('💡 Products table does not exist. You need to create it.')
        console.log('   Run the following SQL in your Supabase SQL Editor:')
        console.log(`
-- Create products table
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2),
  description TEXT,
  category VARCHAR(100),
  image_url TEXT,
  in_stock BOOLEAN DEFAULT true,
  stock_quantity INTEGER DEFAULT 0,
  features JSONB,
  rating INTEGER DEFAULT 0,
  reviews INTEGER DEFAULT 0,
  discount INTEGER DEFAULT 0,
  hidden_on_home BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
        `)
      }
    } else {
      console.log('✅ Products table exists and is accessible')
      console.log(`📊 Found ${productsData?.length || 0} products:`)
      productsData?.forEach(product => {
        console.log(`   - ID: ${product.id}, Name: ${product.name}, Price: $${product.price}`)
      })
    }

    // Test creating a sample order
    console.log('\n🧪 Testing order creation...')
    const testOrderId = `test-${Date.now()}`
    
    try {
      const { data: testOrder, error: testOrderError } = await supabase
        .from('orders')
        .insert([{
          order_id: testOrderId,
          customer_name: 'Test Customer',
          customer_email: 'test@example.com',
          customer_phone: '1234567890',
          customer_city: 'Test City',
          customer_state: 'Test State',
          customer_zip_code: '12345',
          customer_address: 'Test Address',
          total_amount: 99.99,
          payment_option: 'full',
          payment_status: 'pending',
          order_status: 'processing'
        }])
        .select()
        .single()

      if (testOrderError) {
        console.log('❌ Test order creation failed:', testOrderError.message)
      } else {
        console.log('✅ Test order created successfully:', testOrder.id)
        
        // Test creating order items with a valid product ID
        console.log('🧪 Testing order items creation...')
        
        // Use the first available product ID, or skip if no products exist
        const validProductId = productsData && productsData.length > 0 ? productsData[0].id : null
        
        if (validProductId) {
          const { data: testOrderItem, error: testOrderItemError } = await supabase
            .from('order_items')
            .insert([{
              order_id: testOrder.id,
              product_id: validProductId,
              quantity: 1,
              price: 99.99
            }])
            .select()
            .single()

          if (testOrderItemError) {
            console.log('❌ Test order item creation failed:', testOrderItemError.message)
          } else {
            console.log('✅ Test order item created successfully:', testOrderItem.id)
          }
        } else {
          console.log('⚠️ No products available, skipping order items test')
        }

        // Clean up test data
        console.log('🧹 Cleaning up test data...')
        await supabase.from('order_items').delete().eq('order_id', testOrder.id)
        await supabase.from('orders').delete().eq('id', testOrder.id)
        console.log('✅ Test data cleaned up')
      }
    } catch (error) {
      console.log('❌ Error during test:', error.message)
    }

    console.log('\n🎉 Database check complete!')
    console.log('\n📋 Summary:')
    console.log('- If all tables exist and tests pass: Database is ready for orders')
    console.log('- If any table is missing: Run the provided SQL in Supabase dashboard')
    console.log('- If tests fail: Check RLS policies and table permissions')

  } catch (error) {
    console.error('❌ Error in checkOrdersDatabase:', error)
  }
}

// Run the check
checkOrdersDatabase()
