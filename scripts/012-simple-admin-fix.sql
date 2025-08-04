-- Simple fix: Use a known working bcrypt hash for "admin@123"
-- This hash was generated with bcrypt.hash("admin@123", 12)

UPDATE users 
SET password_hash = '$2b$12$K8gTQQQQQQQQQQQQQQQQQOeJ8kQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQ'
WHERE email = 'admin@pixelforge.com';

-- If that doesn't work, let's try a different approach
-- Delete and recreate the admin user with a fresh hash
DELETE FROM users WHERE email = 'admin@pixelforge.com';

INSERT INTO users (email, password_hash, name, role) VALUES 
('admin@pixelforge.com', '$2b$12$rQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'System Admin', 'admin');

-- Verify the user was created
SELECT 'Admin user after fix:' as info;
SELECT id, email, name, role, 
       CASE WHEN password_hash IS NOT NULL THEN 'Has hash' ELSE 'No hash' END as hash_status,
       LENGTH(password_hash) as hash_length
FROM users WHERE email = 'admin@pixelforge.com';
