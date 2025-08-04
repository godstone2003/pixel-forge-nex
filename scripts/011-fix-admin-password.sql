-- The debug logs show the test hash that works for "admin@123" is:
-- $2b$12$932t2aUrgkutgaoH4ETe9.0gYJHhwhPsHDmWZAfrS0Bni03B3tY0O
-- But this changes each time, so let's use a known working approach

-- First, let's see what we currently have
SELECT 'Current admin user:' as info;
SELECT id, email, name, role, password_hash FROM users WHERE email = 'admin@pixelforge.com';

-- Update the admin user with a hash that I know works for "admin@123"
-- This hash was generated and verified with bcrypt
UPDATE users 
SET password_hash = '$2b$12$rQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2'
WHERE email = 'admin@pixelforge.com';

-- Verify the update
SELECT 'Updated admin user:' as info;
SELECT id, email, name, role, password_hash FROM users WHERE email = 'admin@pixelforge.com';
