-- Add sample project leads and developers
INSERT INTO users (email, password_hash, name, role) VALUES
-- Project Leads (password: lead123)
('john.lead@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'John Smith', 'project_lead'),
('sarah.lead@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Sarah Johnson', 'project_lead'),
('mike.lead@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Mike Wilson', 'project_lead'),

-- Developers (password: dev123)
('alice.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Alice Brown', 'developer'),
('bob.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Bob Davis', 'developer'),
('carol.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'Carol Miller', 'developer'),
('david.dev@pixelforge.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 'David Garcia', 'developer')

ON CONFLICT (email) DO NOTHING;
