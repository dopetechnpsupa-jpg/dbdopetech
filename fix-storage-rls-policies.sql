-- Fix Storage RLS Policies for DopeTech Nepal
-- Run this SQL in your Supabase SQL Editor to fix file upload issues

-- =====================================================
-- HERO-IMAGES BUCKET POLICIES
-- =====================================================

-- Public read access to hero-images
CREATE POLICY "Public read access to hero-images" ON storage.objects 
FOR SELECT USING (bucket_id = 'hero-images');

-- Authenticated users can upload to hero-images
CREATE POLICY "Authenticated upload to hero-images" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'hero-images' AND auth.role() = 'authenticated');

-- Authenticated users can update hero-images
CREATE POLICY "Authenticated update hero-images" ON storage.objects 
FOR UPDATE USING (bucket_id = 'hero-images' AND auth.role() = 'authenticated');

-- Authenticated users can delete from hero-images
CREATE POLICY "Authenticated delete from hero-images" ON storage.objects 
FOR DELETE USING (bucket_id = 'hero-images' AND auth.role() = 'authenticated');

-- =====================================================
-- ASSETS BUCKET POLICIES
-- =====================================================

-- Public read access to assets
CREATE POLICY "Public read access to assets" ON storage.objects 
FOR SELECT USING (bucket_id = 'assets');

-- Authenticated users can upload to assets
CREATE POLICY "Authenticated upload to assets" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'assets' AND auth.role() = 'authenticated');

-- Authenticated users can update assets
CREATE POLICY "Authenticated update assets" ON storage.objects 
FOR UPDATE USING (bucket_id = 'assets' AND auth.role() = 'authenticated');

-- Authenticated users can delete from assets
CREATE POLICY "Authenticated delete from assets" ON storage.objects 
FOR DELETE USING (bucket_id = 'assets' AND auth.role() = 'authenticated');

-- =====================================================
-- PRODUCT-IMAGES BUCKET POLICIES
-- =====================================================

-- Public read access to product-images
CREATE POLICY "Public read access to product-images" ON storage.objects 
FOR SELECT USING (bucket_id = 'product-images');

-- Authenticated users can upload to product-images
CREATE POLICY "Authenticated upload to product-images" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'product-images' AND auth.role() = 'authenticated');

-- Authenticated users can update product-images
CREATE POLICY "Authenticated update product-images" ON storage.objects 
FOR UPDATE USING (bucket_id = 'product-images' AND auth.role() = 'authenticated');

-- Authenticated users can delete from product-images
CREATE POLICY "Authenticated delete from product-images" ON storage.objects 
FOR DELETE USING (bucket_id = 'product-images' AND auth.role() = 'authenticated');

-- =====================================================
-- RECEIPTS BUCKET POLICIES (Private)
-- =====================================================

-- Authenticated users can read receipts
CREATE POLICY "Authenticated read access to receipts" ON storage.objects 
FOR SELECT USING (bucket_id = 'receipts' AND auth.role() = 'authenticated');

-- Authenticated users can upload receipts
CREATE POLICY "Authenticated upload to receipts" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'receipts' AND auth.role() = 'authenticated');

-- Authenticated users can update receipts
CREATE POLICY "Authenticated update receipts" ON storage.objects 
FOR UPDATE USING (bucket_id = 'receipts' AND auth.role() = 'authenticated');

-- Authenticated users can delete receipts
CREATE POLICY "Authenticated delete from receipts" ON storage.objects 
FOR DELETE USING (bucket_id = 'receipts' AND auth.role() = 'authenticated');

-- =====================================================
-- AVATARS BUCKET POLICIES
-- =====================================================

-- Public read access to avatars
CREATE POLICY "Public read access to avatars" ON storage.objects 
FOR SELECT USING (bucket_id = 'avatars');

-- Authenticated users can upload avatars
CREATE POLICY "Authenticated upload to avatars" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'avatars' AND auth.role() = 'authenticated');

-- Authenticated users can update avatars
CREATE POLICY "Authenticated update avatars" ON storage.objects 
FOR UPDATE USING (bucket_id = 'avatars' AND auth.role() = 'authenticated');

-- Authenticated users can delete avatars
CREATE POLICY "Authenticated delete from avatars" ON storage.objects 
FOR DELETE USING (bucket_id = 'avatars' AND auth.role() = 'authenticated');

-- =====================================================
-- QR-CODES BUCKET POLICIES
-- =====================================================

-- Public read access to qr-codes
CREATE POLICY "Public read access to qr-codes" ON storage.objects 
FOR SELECT USING (bucket_id = 'qr-codes');

-- Authenticated users can upload qr-codes
CREATE POLICY "Authenticated upload to qr-codes" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'qr-codes' AND auth.role() = 'authenticated');

-- Authenticated users can update qr-codes
CREATE POLICY "Authenticated update qr-codes" ON storage.objects 
FOR UPDATE USING (bucket_id = 'qr-codes' AND auth.role() = 'authenticated');

-- Authenticated users can delete qr-codes
CREATE POLICY "Authenticated delete from qr-codes" ON storage.objects 
FOR DELETE USING (bucket_id = 'qr-codes' AND auth.role() = 'authenticated');

-- =====================================================
-- PRODUCTS BUCKET POLICIES
-- =====================================================

-- Public read access to products
CREATE POLICY "Public read access to products" ON storage.objects 
FOR SELECT USING (bucket_id = 'products');

-- Authenticated users can upload products
CREATE POLICY "Authenticated upload to products" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'products' AND auth.role() = 'authenticated');

-- Authenticated users can update products
CREATE POLICY "Authenticated update products" ON storage.objects 
FOR UPDATE USING (bucket_id = 'products' AND auth.role() = 'authenticated');

-- Authenticated users can delete products
CREATE POLICY "Authenticated delete from products" ON storage.objects 
FOR DELETE USING (bucket_id = 'products' AND auth.role() = 'authenticated');

-- =====================================================
-- CATEGORY-BANNERS BUCKET POLICIES
-- =====================================================

-- Public read access to category-banners
CREATE POLICY "Public read access to category-banners" ON storage.objects 
FOR SELECT USING (bucket_id = 'category-banners');

-- Authenticated users can upload category-banners
CREATE POLICY "Authenticated upload to category-banners" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'category-banners' AND auth.role() = 'authenticated');

-- Authenticated users can update category-banners
CREATE POLICY "Authenticated update category-banners" ON storage.objects 
FOR UPDATE USING (bucket_id = 'category-banners' AND auth.role() = 'authenticated');

-- Authenticated users can delete category-banners
CREATE POLICY "Authenticated delete from category-banners" ON storage.objects 
FOR DELETE USING (bucket_id = 'category-banners' AND auth.role() = 'authenticated');

-- =====================================================
-- ALTERNATIVE: ALLOW ALL OPERATIONS FOR TESTING
-- =====================================================
-- If the above policies don't work, you can temporarily use this more permissive policy:

-- CREATE POLICY "Allow all operations on storage" ON storage.objects 
-- FOR ALL USING (true);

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
-- WHERE tablename = 'objects' 
-- AND schemaname = 'storage'
-- ORDER BY policyname;
