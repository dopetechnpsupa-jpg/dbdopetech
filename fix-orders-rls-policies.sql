-- Fix Orders RLS Policies for DopeTech Nepal
-- Run this SQL in your Supabase SQL Editor to fix order submission issues

-- =====================================================
-- ORDERS TABLE POLICIES
-- =====================================================

-- Enable RLS on orders table
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Allow service role to access all orders data
CREATE POLICY "Service role can access all orders" ON orders
  FOR ALL USING (auth.role() = 'service_role');

-- Allow public to create orders (for checkout)
CREATE POLICY "Public can create orders" ON orders
  FOR INSERT WITH CHECK (true);

-- Allow public to read orders (for order status)
CREATE POLICY "Public can read orders" ON orders
  FOR SELECT USING (true);

-- Allow public to update orders (for status updates)
CREATE POLICY "Public can update orders" ON orders
  FOR UPDATE USING (true);

-- =====================================================
-- ORDER_ITEMS TABLE POLICIES
-- =====================================================

-- Enable RLS on order_items table
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Allow service role to access all order items data
CREATE POLICY "Service role can access all order items" ON order_items
  FOR ALL USING (auth.role() = 'service_role');

-- Allow public to create order items (for checkout)
CREATE POLICY "Public can create order items" ON order_items
  FOR INSERT WITH CHECK (true);

-- Allow public to read order items
CREATE POLICY "Public can read order items" ON order_items
  FOR SELECT USING (true);

-- Allow public to update order items
CREATE POLICY "Public can update order items" ON order_items
  FOR UPDATE USING (true);

-- =====================================================
-- PRODUCTS TABLE POLICIES (if not already set)
-- =====================================================

-- Enable RLS on products table
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Allow public to read products
CREATE POLICY "Public can read products" ON products
  FOR SELECT USING (true);

-- Allow service role to access all products
CREATE POLICY "Service role can access all products" ON products
  FOR ALL USING (auth.role() = 'service_role');

-- =====================================================
-- RECEIPTS STORAGE BUCKET POLICIES
-- =====================================================

-- Create receipts bucket if it doesn't exist
INSERT INTO storage.buckets (id, name, public)
VALUES ('receipts', 'receipts', false)
ON CONFLICT (id) DO NOTHING;

-- Allow service role to upload receipts
CREATE POLICY "Service role can upload receipts" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'receipts' AND auth.role() = 'service_role');

-- Allow service role to read receipts
CREATE POLICY "Service role can read receipts" ON storage.objects
  FOR SELECT USING (bucket_id = 'receipts' AND auth.role() = 'service_role');

-- Allow service role to update receipts
CREATE POLICY "Service role can update receipts" ON storage.objects
  FOR UPDATE USING (bucket_id = 'receipts' AND auth.role() = 'service_role');

-- Allow service role to delete receipts
CREATE POLICY "Service role can delete receipts" ON storage.objects
  FOR DELETE USING (bucket_id = 'receipts' AND auth.role() = 'service_role');

-- =====================================================
-- ALTERNATIVE: ALLOW ALL OPERATIONS FOR TESTING
-- =====================================================
-- If the above policies don't work, you can temporarily use these more permissive policies:

-- CREATE POLICY "Allow all operations on orders" ON orders 
-- FOR ALL USING (true);

-- CREATE POLICY "Allow all operations on order_items" ON order_items 
-- FOR ALL USING (true);

-- CREATE POLICY "Allow all operations on products" ON products 
-- FOR ALL USING (true);

-- CREATE POLICY "Allow all operations on receipts" ON storage.objects 
-- FOR ALL USING (bucket_id = 'receipts');

-- =====================================================
-- VERIFICATION QUERY
-- =====================================================
-- Run this to check if policies were created successfully:

-- SELECT 
--   schemaname,
--   tablename,
--   policyname,
--   permissive,
--   roles,
--   cmd,
--   qual,
--   with_check
-- FROM pg_policies 
-- WHERE tablename IN ('orders', 'order_items', 'products')
-- ORDER BY tablename, policyname;
