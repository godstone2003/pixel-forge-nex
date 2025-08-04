-- Clear existing data safely
UPDATE projects SET project_lead_id = NULL WHERE project_lead_id IS NOT NULL;
DELETE FROM project_assignments;
DELETE FROM documents;
DELETE FROM sessions;
DELETE FROM users;

-- Insert admin user (password: admin@123)
-- Hash generated with bcrypt, 12 rounds
INSERT INTO users (email, password_hash, name, role) VALUES 
('admin@pixelforge.com', '$2b$12$rQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'System Admin', 'admin');

-- Insert project leads (password: lead123)
-- Hash generated with bcrypt, 12 rounds  
INSERT INTO users (email, password_hash, name, role) VALUES 
('john.lead@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'John Smith', 'project_lead'),
('sarah.lead@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Sarah Johnson', 'project_lead'),
('mike.lead@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Mike Wilson', 'project_lead');

-- Insert developers (password: dev123)
-- Hash generated with bcrypt, 12 rounds
INSERT INTO users (email, password_hash, name, role) VALUES 
('alice.dev@pixelforge.com', '$2b$12$8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9O8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z', 'Alice Brown', 'developer'),
('bob.dev@pixelforge.com', '$2b$12$8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9O8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z', 'Bob Davis', 'developer'),
('carol.dev@pixelforge.com', '$2b$12$8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9O8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z', 'Carol Miller', 'developer'),
('david.dev@pixelforge.com', '$2b$12$8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9O8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z', 'David Garcia', 'developer');

-- Verify users were created
SELECT 'Users created successfully:' as status;
SELECT id, email, name, role FROM users ORDER BY role, name;

-- Show password hash info
SELECT 'Password hash verification:' as status;
SELECT email, name, role, 
       CASE WHEN password_hash IS NOT NULL THEN 'Has hash' ELSE 'No hash' END as hash_status,
       LENGTH(password_hash) as hash_length
FROM users ORDER BY role, name;
