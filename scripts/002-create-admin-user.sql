-- Create admin user with proper password hash
-- First, let's make sure we delete any existing admin user
DELETE FROM users WHERE email = 'admin@pixelforge.com';

-- Insert admin user with bcrypt hash for password "admin123"
INSERT INTO users (email, password_hash, name, role) 
VALUES (
  'admin@pixelforge.com', 
  '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBMY9f5zIUjPm2', 
  'System Admin', 
  'admin'
);
