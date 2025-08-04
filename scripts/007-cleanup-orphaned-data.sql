-- Check for any orphaned data
SELECT 'Checking for orphaned projects:' as info;
SELECT p.id, p.name, p.project_lead_id, u.name as lead_name
FROM projects p
LEFT JOIN users u ON p.project_lead_id = u.id
WHERE u.id IS NULL;

-- Check for orphaned project assignments
SELECT 'Checking for orphaned assignments:' as info;
SELECT pa.id, pa.project_id, pa.user_id, u.name as user_name
FROM project_assignments pa
LEFT JOIN users u ON pa.user_id = u.id
WHERE u.id IS NULL;

-- Check for orphaned documents
SELECT 'Checking for orphaned documents:' as info;
SELECT d.id, d.original_name, d.uploaded_by, u.name as uploader_name
FROM documents d
LEFT JOIN users u ON d.uploaded_by = u.id
WHERE u.id IS NULL;

-- Clean up orphaned project assignments (if any)
DELETE FROM project_assignments 
WHERE user_id NOT IN (SELECT id FROM users);

-- Clean up orphaned documents (if any)
DELETE FROM documents 
WHERE uploaded_by NOT IN (SELECT id FROM users);

-- For orphaned projects, we'll assign them to admin user
UPDATE projects 
SET project_lead_id = (SELECT id FROM users WHERE email = 'admin@pixelforge.com' LIMIT 1)
WHERE project_lead_id NOT IN (SELECT id FROM users);

SELECT 'Cleanup completed!' as info;
