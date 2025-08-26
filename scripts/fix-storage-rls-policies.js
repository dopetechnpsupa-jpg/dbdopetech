const { createClient } = require('@supabase/supabase-js')

// Supabase configuration
const supabaseUrl = 'https://aizgswoelfdkhyosgvzu.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFpemdzd29lbGZka2h5b3Nndnp1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTA1NTIyNSwiZXhwIjoyMDcwNjMxMjI1fQ.gLnsyAhR8VSjbe37LdEHuFBGNDufqC4jZ9X3UOSNuGc'

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function fixStorageRLSPolicies() {
  try {
    console.log('🔧 Fixing storage RLS policies for all buckets...')

    // Get existing buckets
    const { data: existingBuckets, error: listError } = await supabase.storage.listBuckets()
    
    if (listError) {
      console.error('❌ Error listing buckets:', listError)
      return
    }

    console.log('📋 Found buckets:', existingBuckets?.map(b => b.name) || [])

    // Define RLS policies for each bucket
    const bucketPolicies = [
      {
        name: 'hero-images',
        policies: [
          {
            name: 'Public read access',
            sql: `CREATE POLICY "Public read access to hero-images" ON storage.objects FOR SELECT USING (bucket_id = 'hero-images');`
          },
          {
            name: 'Authenticated upload access',
            sql: `CREATE POLICY "Authenticated upload to hero-images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'hero-images' AND auth.role() = 'authenticated');`
          },
          {
            name: 'Authenticated update access',
            sql: `CREATE POLICY "Authenticated update hero-images" ON storage.objects FOR UPDATE USING (bucket_id = 'hero-images' AND auth.role() = 'authenticated');`
          },
          {
            name: 'Authenticated delete access',
            sql: `CREATE POLICY "Authenticated delete from hero-images" ON storage.objects FOR DELETE USING (bucket_id = 'hero-images' AND auth.role() = 'authenticated');`
          }
        ]
      },
      {
        name: 'assets',
        policies: [
          {
            name: 'Public read access',
            sql: `CREATE POLICY "Public read access to assets" ON storage.objects FOR SELECT USING (bucket_id = 'assets');`
          },
          {
            name: 'Authenticated upload access',
            sql: `CREATE POLICY "Authenticated upload to assets" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'assets' AND auth.role() = 'authenticated');`
          },
          {
            name: 'Authenticated update access',
            sql: `CREATE POLICY "Authenticated update assets" ON storage.objects FOR UPDATE USING (bucket_id = 'assets' AND auth.role() = 'authenticated');`
          },
          {
            name: 'Authenticated delete access',
            sql: `CREATE POLICY "Authenticated delete from assets" ON storage.objects FOR DELETE USING (bucket_id = 'assets' AND auth.role() = 'authenticated');`
          }
        ]
      },
      {
        name: 'product-images',
        policies: [
          {
            name: 'Public read access',
            sql: `CREATE POLICY "Public read access to product-images" ON storage.objects FOR SELECT USING (bucket_id = 'product-images');`
          },
          {
            name: 'Authenticated upload access',
            sql: `CREATE POLICY "Authenticated upload to product-images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'product-images' AND auth.role() = 'authenticated');`
          },
          {
            name: 'Authenticated update access',
            sql: `CREATE POLICY "Authenticated update product-images" ON storage.objects FOR UPDATE USING (bucket_id = 'product-images' AND auth.role() = 'authenticated');`
          },
          {
            name: 'Authenticated delete access',
            sql: `CREATE POLICY "Authenticated delete from product-images" ON storage.objects FOR DELETE USING (bucket_id = 'product-images' AND auth.role() = 'authenticated');`
          }
        ]
      },
      {
        name: 'receipts',
        policies: [
          {
            name: 'Authenticated read access',
            sql: `CREATE POLICY "Authenticated read access to receipts" ON storage.objects FOR SELECT USING (bucket_id = 'receipts' AND auth.role() = 'authenticated');`
          },
          {
            name: 'Authenticated upload access',
            sql: `CREATE POLICY "Authenticated upload to receipts" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'receipts' AND auth.role() = 'authenticated');`
          },
          {
            name: 'Authenticated update access',
            sql: `CREATE POLICY "Authenticated update receipts" ON storage.objects FOR UPDATE USING (bucket_id = 'receipts' AND auth.role() = 'authenticated');`
          },
          {
            name: 'Authenticated delete access',
            sql: `CREATE POLICY "Authenticated delete from receipts" ON storage.objects FOR DELETE USING (bucket_id = 'receipts' AND auth.role() = 'authenticated');`
          }
        ]
      },
      {
        name: 'avatars',
        policies: [
          {
            name: 'Public read access',
            sql: `CREATE POLICY "Public read access to avatars" ON storage.objects FOR SELECT USING (bucket_id = 'avatars');`
          },
          {
            name: 'Authenticated upload access',
            sql: `CREATE POLICY "Authenticated upload to avatars" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'avatars' AND auth.role() = 'authenticated');`
          },
          {
            name: 'Authenticated update access',
            sql: `CREATE POLICY "Authenticated update avatars" ON storage.objects FOR UPDATE USING (bucket_id = 'avatars' AND auth.role() = 'authenticated');`
          },
          {
            name: 'Authenticated delete access',
            sql: `CREATE POLICY "Authenticated delete from avatars" ON storage.objects FOR DELETE USING (bucket_id = 'avatars' AND auth.role() = 'authenticated');`
          }
        ]
      },
      {
        name: 'qr-codes',
        policies: [
          {
            name: 'Public read access',
            sql: `CREATE POLICY "Public read access to qr-codes" ON storage.objects FOR SELECT USING (bucket_id = 'qr-codes');`
          },
          {
            name: 'Authenticated upload access',
            sql: `CREATE POLICY "Authenticated upload to qr-codes" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'qr-codes' AND auth.role() = 'authenticated');`
          },
          {
            name: 'Authenticated update access',
            sql: `CREATE POLICY "Authenticated update qr-codes" ON storage.objects FOR UPDATE USING (bucket_id = 'qr-codes' AND auth.role() = 'authenticated');`
          },
          {
            name: 'Authenticated delete access',
            sql: `CREATE POLICY "Authenticated delete from qr-codes" ON storage.objects FOR DELETE USING (bucket_id = 'qr-codes' AND auth.role() = 'authenticated');`
          }
        ]
      }
    ]

    // Apply policies for each bucket
    for (const bucketConfig of bucketPolicies) {
      const bucketExists = existingBuckets?.find(b => b.name === bucketConfig.name)
      
      if (bucketExists) {
        console.log(`\n🔧 Setting up policies for ${bucketConfig.name} bucket...`)
        
        for (const policy of bucketConfig.policies) {
          try {
            // Try to create the policy
            const { error: policyError } = await supabase.rpc('exec_sql', {
              sql: policy.sql
            })
            
            if (policyError) {
              if (policyError.message.includes('already exists')) {
                console.log(`  ✅ ${policy.name} - already exists`)
              } else {
                console.log(`  ⚠️  ${policy.name} - error: ${policyError.message}`)
              }
            } else {
              console.log(`  ✅ ${policy.name} - created successfully`)
            }
          } catch (error) {
            console.log(`  ⚠️  ${policy.name} - error: ${error.message}`)
          }
        }
      } else {
        console.log(`⚠️  Bucket ${bucketConfig.name} not found, skipping policies`)
      }
    }

    console.log('\n🎉 RLS Policy setup complete!')
    console.log('\n📋 Next steps:')
    console.log('1. Test file upload in your application')
    console.log('2. If you still get RLS errors, you may need to:')
    console.log('   - Go to Supabase Dashboard > Storage > Policies')
    console.log('   - Manually create the policies for each bucket')
    console.log('   - Or run this script again')

  } catch (error) {
    console.error('❌ Error in fixStorageRLSPolicies:', error)
  }
}

// Run the fix
fixStorageRLSPolicies()
