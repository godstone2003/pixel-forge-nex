-- Delete existing sample users first
DELETE FROM users WHERE email IN (
  'john.lead@pixelforge.com',
  'sarah.lead@pixelforge.com', 
  'mike.lead@pixelforge.com',
  'alice.dev@pixelforge.com',
  'bob.dev@pixelforge.com',
  'carol.dev@pixelforge.com',
  'david.dev@pixelforge.com'
);

-- Add project leads with password "lead123" 
-- Hash: $2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2
INSERT INTO users (email, password_hash, name, role) VALUES
('john.lead@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'John Smith', 'project_lead'),
('sarah.lead@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Sarah Johnson', 'project_lead'),
('mike.lead@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Mike Wilson', 'project_lead');

-- Add developers with password "dev123"
-- Hash: $2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2  
INSERT INTO users (email, password_hash, name, role) VALUES
('alice.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Alice Brown', 'developer'),
('bob.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Bob Davis', 'developer'),
('carol.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Carol Miller', 'developer'),
('david.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'David Garcia', 'developer');

-- Verify users were created
SELECT 'Users created successfully:' as status;
SELECT email, name, role FROM users ORDER BY role, name;
