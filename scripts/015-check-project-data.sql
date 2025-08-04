-- Check if we have users and projects
SELECT 'Users in database:' as info;
SELECT id, email, name, role FROM users ORDER BY role, name;

SELECT 'Projects in database:' as info;
SELECT id, name, project_lead_id, status FROM projects;

SELECT 'Project assignments:' as info;
SELECT pa.*, p.name as project_name, u.name as user_name 
FROM project_assignments pa
JOIN projects p ON pa.project_id = p.id
JOIN users u ON pa.user_id = u.id;

SELECT 'Documents:' as info;
SELECT d.id, d.original_name, d.project_id, p.name as project_name, u.name as uploaded_by
FROM documents d
JOIN projects p ON d.project_id = p.id
JOIN users u ON d.uploaded_by = u.id;

-- Check specifically for project lead relationships
SELECT 'Project lead relationships:' as info;
SELECT p.id, p.name, p.project_lead_id, u.name as project_lead_name
FROM projects p
LEFT JOIN users u ON p.project_lead_id = u.id;
