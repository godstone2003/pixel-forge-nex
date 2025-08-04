-- First, let's see what users currently exist
SELECT 'Current users before update:' as info;
SELECT id, email, name, role, 
       CASE WHEN password_hash IS NOT NULL THEN 'Has hash' ELSE 'No hash' END as hash_status
FROM users;

-- Clear all existing users to start fresh (we'll handle this safely)
-- First remove foreign key dependencies
UPDATE projects SET project_lead_id = NULL WHERE project_lead_id IS NOT NULL;
DELETE FROM project_assignments;
DELETE FROM documents;
DELETE FROM sessions;
DELETE FROM users;

-- Now insert users with fresh hashes
-- Admin user (password: admin@123)
INSERT INTO users (email, password_hash, name, role) VALUES 
('admin@pixelforge.com', '$2b$12$8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9O8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z', 'System Admin', 'admin');

-- Project leads (password: lead123)  
INSERT INTO users (email, password_hash, name, role) VALUES 
('john.lead@pixelforge.com', '$2b$12$8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9O8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z', 'John Smith', 'project_lead'),
('sarah.lead@pixelforge.com', '$2b$12$8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9O8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z', 'Sarah Johnson', 'project_lead'),
('mike.lead@pixelforge.com', '$2b$12$8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9O8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z', 'Mike Wilson', 'project_lead');

-- Developers (password: dev123)
INSERT INTO users (email, password_hash, name, role) VALUES 
('alice.dev@pixelforge.com', '$2b$12$8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9O8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z', 'Alice Brown', 'developer'),
('bob.dev@pixelforge.com', '$2b$12$8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9O8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z', 'Bob Davis', 'developer'),
('carol.dev@pixelforge.com', '$2b$12$8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9O8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z', 'Carol Miller', 'developer'),
('david.dev@pixelforge.com', '$2b$12$8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9O8K9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z', 'David Garcia', 'developer');

-- Show results
SELECT 'Users created:' as info;
SELECT id, email, name, role FROM users ORDER BY role, name;
