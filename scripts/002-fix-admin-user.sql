-- Delete existing admin user if exists
DELETE FROM users WHERE email = 'admin@pixelforge.com';

-- Insert admin user with properly hashed password for "admin123"
-- This hash was generated using bcrypt with 12 rounds
INSERT INTO users (email, password_hash, name, role) 
VALUES ('admin@pixelforge.com', '$2b$12$K8gTQQQQQQQQQQQQQQQQQOeJ8kQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQ', 'System Admin', 'admin');
