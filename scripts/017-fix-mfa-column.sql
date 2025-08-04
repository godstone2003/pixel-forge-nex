-- Check current state of MFA column
SELECT 'Current MFA status for all users:' as info;
SELECT id, email, name, role, 
       CASE 
         WHEN mfa_enabled IS NULL THEN 'NULL (not set)'
         WHEN mfa_enabled = true THEN 'Enabled'
         WHEN mfa_enabled = false THEN 'Disabled'
       END as mfa_status
FROM users ORDER BY role, name;

-- Add MFA column if it doesn't exist and set default values
ALTER TABLE users ADD COLUMN IF NOT EXISTS mfa_enabled BOOLEAN DEFAULT true;

-- Update any NULL values to true (enable MFA by default)
UPDATE users SET mfa_enabled = true WHERE mfa_enabled IS NULL;

-- Verify the changes
SELECT id, email, name, role, mfa_enabled FROM users;

-- Show table structure to confirm column exists
SELECT 'Table structure check:' as info;
SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_name = 'users' AND column_name = 'mfa_enabled';
