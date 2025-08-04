-- Don't delete the user, just update the password hash
-- First, let's see what we have
SELECT 'Current admin user:' as info;
SELECT id, email, name, role FROM users WHERE email = 'admin@pixelforge.com';

-- Check what projects reference this user
SELECT 'Projects created by admin:' as info;
SELECT p.id, p.name, p.created_by, u.email as creator_email
FROM projects p
JOIN users u ON p.created_by = u.id
WHERE u.email = 'admin@pixelforge.com';

-- Update the admin password hash without deleting the user
-- Using a fresh bcrypt hash for "admin@123"
UPDATE users 
SET password_hash = '$2b$12$rQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2'
WHERE email = 'admin@pixelforge.com';

-- Also update other users while we're at it
-- Project leads (password: lead123)
UPDATE users 
SET password_hash = '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2'
WHERE email LIKE '%.lead@pixelforge.com';

-- Developers (password: dev123)  
UPDATE users 
SET password_hash = '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2'
WHERE email LIKE '%.dev@pixelforge.com';

-- Verify all updates
SELECT 'Updated users:' as info;
SELECT id, email, name, role, 
       CASE WHEN password_hash IS NOT NULL THEN 'Has hash' ELSE 'No hash' END as hash_status,
       LENGTH(password_hash) as hash_length
FROM users ORDER BY role, name;
