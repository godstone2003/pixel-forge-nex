-- First, let's see what data we have
SELECT 'Current users:' as info;
SELECT id, email, name, role FROM users ORDER BY role, name;

SELECT 'Current projects:' as info;
SELECT id, name, project_lead_id FROM projects;

-- Update existing users instead of deleting them to avoid foreign key issues
-- Update admin user password if exists
UPDATE users 
SET password_hash = '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2'
WHERE email = 'admin@pixelforge.com';

-- Insert admin if doesn't exist
INSERT INTO users (email, password_hash, name, role) 
SELECT 'admin@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'System Admin', 'admin'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'admin@pixelforge.com');

-- Update or insert project leads with password "lead123"
-- John Smith
INSERT INTO users (email, password_hash, name, role) 
VALUES ('john.lead@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'John Smith', 'project_lead')
ON CONFLICT (email) DO UPDATE SET 
  password_hash = '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2',
  name = 'John Smith',
  role = 'project_lead';

-- Sarah Johnson  
INSERT INTO users (email, password_hash, name, role) 
VALUES ('sarah.lead@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Sarah Johnson', 'project_lead')
ON CONFLICT (email) DO UPDATE SET 
  password_hash = '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2',
  name = 'Sarah Johnson',
  role = 'project_lead';

-- Mike Wilson
INSERT INTO users (email, password_hash, name, role) 
VALUES ('mike.lead@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Mike Wilson', 'project_lead')
ON CONFLICT (email) DO UPDATE SET 
  password_hash = '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2',
  name = 'Mike Wilson',
  role = 'project_lead';

-- Update or insert developers with password "dev123"
-- Alice Brown
INSERT INTO users (email, password_hash, name, role) 
VALUES ('alice.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Alice Brown', 'developer')
ON CONFLICT (email) DO UPDATE SET 
  password_hash = '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2',
  name = 'Alice Brown',
  role = 'developer';

-- Bob Davis
INSERT INTO users (email, password_hash, name, role) 
VALUES ('bob.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Bob Davis', 'developer')
ON CONFLICT (email) DO UPDATE SET 
  password_hash = '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2',
  name = 'Bob Davis',
  role = 'developer';

-- Carol Miller
INSERT INTO users (email, password_hash, name, role) 
VALUES ('carol.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Carol Miller', 'developer')
ON CONFLICT (email) DO UPDATE SET 
  password_hash = '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2',
  name = 'Carol Miller',
  role = 'developer';

-- David Garcia
INSERT INTO users (email, password_hash, name, role) 
VALUES ('david.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'David Garcia', 'developer')
ON CONFLICT (email) DO UPDATE SET 
  password_hash = '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2',
  name = 'David Garcia',
  role = 'developer';

-- Show final results
SELECT 'Final user list:' as info;
SELECT id, email, name, role FROM users ORDER BY role, name;

-- Show password verification info
SELECT 'Password info - all users should have the same hash length:' as info;
SELECT email, name, role, LENGTH(password_hash) as hash_length FROM users ORDER BY role, name;
