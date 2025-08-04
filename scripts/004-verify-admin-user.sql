-- Check if admin user exists
SELECT email, name, role, 
       CASE 
         WHEN password_hash IS NOT NULL THEN 'Password hash exists'
         ELSE 'No password hash'
       END as password_status
FROM users 
WHERE email = 'admin@pixelforge.com';

-- If no admin user exists, create one
INSERT INTO users (email, password_hash, name, role) 
SELECT 'admin@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'System Admin', 'admin'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'admin@pixelforge.com');

-- Verify the admin user exists
SELECT 'Admin user verification:' as status;
SELECT email, name, role FROM users WHERE email = 'admin@pixelforge.com';
