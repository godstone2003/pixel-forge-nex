# PixelForge Nexus - Complete Testing Guide

## 🔐 **User Accounts**

### Admin Account
- **Email**: admin@pixelforge.com
- **Password**: admin@123
- **Permissions**: Full access to everything

### Project Lead Accounts
- **Email**: john.lead@pixelforge.com | **Password**: lead123
- **Email**: sarah.lead@pixelforge.com | **Password**: lead123  
- **Email**: mike.lead@pixelforge.com | **Password**: lead123
- **Permissions**: Manage their own projects, assign developers, upload documents

### Developer Accounts
- **Email**: alice.dev@pixelforge.com | **Password**: dev123
- **Email**: bob.dev@pixelforge.com | **Password**: dev123
- **Email**: carol.dev@pixelforge.com | **Password**: dev123
- **Email**: david.dev@pixelforge.com | **Password**: dev123
- **Permissions**: View assigned projects and documents

## 🧪 **Testing Scenarios**

### 1. **Admin Testing**

#### Login as Admin
1. Go to `/auth/signin`
2. Use: admin@pixelforge.com / admin@123
3. Should redirect to admin dashboard

#### Create a Project
1. Click "Add Project" button
2. Fill in:
   - **Project Name**: "Website Redesign"
   - **Description**: "Redesign company website with modern UI"
   - **Deadline**: Select a future date
   - **Project Lead**: Select "John Smith" from dropdown
3. Click "Add Project"
4. Should see success message and project appears in list

#### Add New Users
1. Click "Add User" button
2. Fill in:
   - **Name**: "Test Developer"
   - **Email**: "test.dev@pixelforge.com"
   - **Password**: "test123"
   - **Role**: Select "Developer"
3. Click "Add User"
4. Should see success message and user appears in list

#### Mark Project Complete
1. Find an active project
2. Click "Complete" button
3. Status should change to "completed"

### 2. **Project Lead Testing**

#### Login as Project Lead
1. Sign out from admin account
2. Login with: john.lead@pixelforge.com / lead123
3. Should see project lead dashboard

#### View Assigned Projects
1. Should see projects where John is the project lead
2. Each project shows assigned developers (if any)

#### Assign Developers to Project
1. Find a project in your dashboard
2. Use the "Assign developer" dropdown
3. Select a developer (e.g., "Alice Brown")
4. Developer should be added to the project
5. Should see developer's name in the "Assigned Developers" section

#### Upload Documents
1. Click "Upload Document" button on a project
2. Select a file from your computer
3. Click "Upload"
4. Document should appear in project details

### 3. **Developer Testing**

#### Login as Developer
1. Sign out from project lead account
2. Login with: alice.dev@pixelforge.com / dev123
3. Should see developer dashboard

#### View Assigned Projects
1. Should only see projects you're assigned to
2. Can click project names to view details
3. Can see project documents uploaded by leads/admins

### 4. **Project Details Testing**

#### View Project Details
1. From any dashboard, click a project name
2. Should see:
   - Project information (name, description, deadline, status)
   - Project lead name
   - Assigned team members
   - Uploaded documents with metadata

#### Access Control Testing
1. Try accessing a project you're not assigned to
2. Should see "Project not found or access denied"

### 5. **Account Settings Testing**

#### Change Password
1. Click "Account Settings" in header
2. Fill in current password and new password
3. Click "Update Password"
4. Sign out and try logging in with new password

### 6. **Navigation Testing**

#### Test All Navigation
1. Dashboard → Account Settings → Dashboard
2. Dashboard → Project Details → Dashboard
3. Sign out → Sign in → Dashboard

## 🔄 **Complete Workflow Test**

### End-to-End Project Management
1. **Admin**: Create project "Mobile App Development"
2. **Admin**: Assign John as project lead
3. **John (Project Lead)**: Login and see the project
4. **John**: Assign Alice and Bob as developers
5. **John**: Upload project requirements document
6. **Alice (Developer)**: Login and see assigned project
7. **Alice**: View project details and download document
8. **Admin**: Mark project as completed when done

## 🐛 **Things to Test For**

### Security Testing
- Try accessing `/dashboard` without logging in → Should redirect to signin
- Try accessing other user's projects → Should be denied
- Try uploading files as developer → Should be denied

### Error Handling
- Try logging in with wrong password → Should show error
- Try creating project without selecting lead → Should show error
- Try accessing non-existent project → Should show 404

### UI/UX Testing
- Forms should reset after successful submission
- Success/error messages should appear
- Loading states should work
- Responsive design on mobile

## 📝 **Expected Results**

### Admin Dashboard Should Show:
- List of all projects with status badges
- List of all users with role badges
- Forms to add new projects and users
- Ability to mark projects complete

### Project Lead Dashboard Should Show:
- Only their assigned projects
- Assigned developers for each project
- Ability to assign more developers
- Document upload functionality

### Developer Dashboard Should Show:
- Only projects they're assigned to
- Project documents they can access
- Project details and deadlines

## 🚨 **Common Issues & Solutions**

### Login Issues
- Make sure you're using the correct password format
- Check console for detailed error messages
- Verify database connection is working

### Project Assignment Issues
- Make sure project lead exists before creating project
- Developers must exist before they can be assigned
- Check that user roles are correct

### Document Upload Issues
- Only admins and project leads can upload
- File size limits may apply
- Check file permissions and storage
