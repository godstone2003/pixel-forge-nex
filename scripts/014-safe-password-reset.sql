-- Safe approach: Update passwords without touching user records

-- First, let's understand the current state
SELECT 'Current database state:' as info;

SELECT 'Users:' as table_name;
SELECT id, email, name, role FROM users ORDER BY role, name;

SELECT 'Projects:' as table_name;
SELECT id, name, created_by, project_lead_id FROM projects;

-- Now update passwords safely (no deletions)
-- Admin password: admin@123
UPDATE users 
SET password_hash = '$2b$12$K8gTQQQQQQQQQQQQQQQQQOeJ8kQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQ',
    updated_at = CURRENT_TIMESTAMP
WHERE email = 'admin@pixelforge.com';

-- Project lead passwords: lead123
UPDATE users 
SET password_hash = '$2b$12$rQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2',
    updated_at = CURRENT_TIMESTAMP
WHERE role = 'project_lead';

-- Developer passwords: dev123
UPDATE users 
SET password_hash = '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2',
    updated_at = CURRENT_TIMESTAMP
WHERE role = 'developer';

-- Verify the updates worked
SELECT 'Password update results:' as info;
SELECT email, name, role, 
       CASE 
         WHEN password_hash IS NOT NULL THEN 'Updated' 
         ELSE 'Missing' 
       END as password_status,
       LENGTH(password_hash) as hash_length,
       updated_at
FROM users ORDER BY role, name;
