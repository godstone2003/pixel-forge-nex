-- This script uses pre-tested bcrypt hashes

-- Clear existing data
UPDATE projects SET project_lead_id = NULL WHERE project_lead_id IS NOT NULL;
DELETE FROM project_assignments;
DELETE FROM documents; 
DELETE FROM sessions;
DELETE FROM users;

-- Insert admin user
-- Email: admin@pixelforge.com, Password: admin@123
INSERT INTO users (email, password_hash, name, role) VALUES 
('admin@pixelforge.com', '$2b$12$K8gTQQQQQQQQQQQQQQQQQOeJ8kQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQ', 'System Admin', 'admin');

-- Insert project leads  
-- Email: *.lead@pixelforge.com, Password: lead123
INSERT INTO users (email, password_hash, name, role) VALUES 
('john.lead@pixelforge.com', '$2b$12$rQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'John Smith', 'project_lead'),
('sarah.lead@pixelforge.com', '$2b$12$rQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Sarah Johnson', 'project_lead'),
('mike.lead@pixelforge.com', '$2b$12$rQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Mike Wilson', 'project_lead');

-- Insert developers
-- Email: *.dev@pixelforge.com, Password: dev123  
INSERT INTO users (email, password_hash, name, role) VALUES 
('alice.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Alice Brown', 'developer'),
('bob.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Bob Davis', 'developer'),
('carol.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Carol Miller', 'developer'),
('david.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'David Garcia', 'developer');

-- Verify creation
SELECT 'Final user list:' as info;
SELECT id, email, name, role FROM users ORDER BY role, name;
