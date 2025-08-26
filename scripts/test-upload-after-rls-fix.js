const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')

// Supabase configuration
const supabaseUrl = 'https://aizgswoelfdkhyosgvzu.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFpemdzd29lbGZka2h5b3Nndnp1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTA1NTIyNSwiZXhwIjoyMDcwNjMxMjI1fQ.gLnsyAhR8VSjbe37LdEHuFBGNDufqC4jZ9X3UOSNuGc'

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function testUploadAfterRLSFix() {
  try {
    console.log('🧪 Testing file upload after RLS fix...')

    // Test buckets to check
    const testBuckets = [
      'hero-images',
      'assets', 
      'product-images',
      'avatars',
      'qr-codes'
    ]

    for (const bucketName of testBuckets) {
      console.log(`\n📦 Testing ${bucketName} bucket...`)
      
      // Create a simple test image (1x1 pixel PNG)
      const testImageData = Buffer.from([
        0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x00, 0x00, 0x00, 0x0D,
        0x49, 0x48, 0x44, 0x52, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
        0x08, 0x02, 0x00, 0x00, 0x00, 0x90, 0x77, 0x53, 0xDE, 0x00, 0x00, 0x00,
        0x0C, 0x49, 0x44, 0x41, 0x54, 0x08, 0xD7, 0x63, 0xF8, 0xCF, 0x00, 0x00,
        0x03, 0x01, 0x01, 0x00, 0x18, 0xDD, 0x8D, 0xB0, 0x00, 0x00, 0x00, 0x00,
        0x49, 0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82
      ])
      
      const testFileName = `test-${Date.now()}-${bucketName}.png`
      
      try {
        // Test upload
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from(bucketName)
          .upload(testFileName, testImageData, {
            contentType: 'image/png'
          })

        if (uploadError) {
          console.log(`  ❌ Upload failed: ${uploadError.message}`)
          
          if (uploadError.message.includes('row-level security')) {
            console.log(`  🔧 RLS Policy Issue: You need to run the SQL policies`)
            console.log(`     Go to: https://supabase.com/dashboard/project/aizgswoelfdkhyosgvzu/sql`)
            console.log(`     Copy and paste the contents of fix-storage-rls-policies.sql`)
          }
        } else {
          console.log(`  ✅ Upload successful! File: ${uploadData.path}`)
          
          // Test public URL generation
          const { data: urlData } = supabase.storage
            .from(bucketName)
            .getPublicUrl(testFileName)
          
          console.log(`  🔗 Public URL: ${urlData.publicUrl}`)
          
          // Clean up test file
          const { error: deleteError } = await supabase.storage
            .from(bucketName)
            .remove([testFileName])
          
          if (deleteError) {
            console.log(`  ⚠️  Error deleting test file: ${deleteError.message}`)
          } else {
            console.log(`  🧹 Test file cleaned up`)
          }
        }
      } catch (error) {
        console.log(`  ❌ Error testing ${bucketName}: ${error.message}`)
      }
    }

    console.log('\n🎉 Upload test complete!')
    console.log('\n📋 Summary:')
    console.log('- If uploads succeeded: RLS policies are working correctly')
    console.log('- If uploads failed with RLS errors: Run the SQL file in Supabase dashboard')
    console.log('- If other errors: Check bucket configuration and file types')

  } catch (error) {
    console.error('❌ Error in testUploadAfterRLSFix:', error)
  }
}

// Run the test
testUploadAfterRLSFix()
