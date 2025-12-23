# 👑 Super User (Admin) Setup Guide

Complete guide for creating and managing the admin super user account.

---

## 🔑 What is a Super User?

A **Super User (Admin)** has complete control over the system:
- ✅ View all employees and chairs
- ✅ Create new employee accounts
- ✅ Create new chair accounts
- ✅ Delete user accounts
- ✅ Manage user status (active/inactive/suspended)
- ✅ View complete user database
- ✅ Assign departments

**Admin accounts cannot be deleted** - they are protected.

---

## 🚀 Create Your First Admin Account

### Step 1: Via PowerShell

```powershell
$adminSecret = "admin-super-secret-2025"  # Default secret key

$response = Invoke-WebRequest -Uri "http://localhost:3000/api/auth/admin-register" `
  -Method Post `
  -ContentType "application/json" `
  -Body (@{
    email = "admin@ausdauer.com"
    password = "SuperSecureAdminPassword123!"
    fullName = "System Administrator"
    adminSecret = $adminSecret
  } | ConvertTo-Json)

$data = $response.Content | ConvertFrom-Json
Write-Host "✅ Admin Created!"
Write-Host "Email: $($data.user.email)"
Write-Host "Token: $($data.token)"
```

### Step 2: Via cURL

```bash
curl -X POST http://localhost:3000/api/auth/admin-register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@ausdauer.com",
    "password": "SuperSecureAdminPassword123!",
    "fullName": "System Administrator",
    "adminSecret": "admin-super-secret-2025"
  }'
```

### Step 3: Login as Admin

1. Go to http://localhost:3000/login
2. Email: `admin@ausdauer.com`
3. Password: `SuperSecureAdminPassword123!`
4. Role: **Admin** (new option)
5. Click "Launch Mission"
6. Redirected to Admin Control Center at `/admin`

---

## 🛡️ Admin Secret Key

The admin registration requires a secret key:

**Default Secret Key:**
```
admin-super-secret-2025
```

**Change the Secret Key:**

1. Open `.env.local`
2. Add or update:
   ```
   ADMIN_SECRET_KEY=your-custom-secret-key-here
   ```
3. Restart dev server: `npm run dev`
4. Use new secret key for admin registration

**Never share the secret key!**

---

## 📊 Admin Dashboard Features

Once logged in as admin, you access the **Admin Control Center** with:

### 👥 User Management
- **View all users** - Employees and Chairs
- **Search users** - By email or name
- **Filter by role** - Employees, Chairs, or All
- **View user details**:
  - Email address
  - Full name
  - Role (Employee/Chair)
  - Department
  - Status (Active/Inactive/Suspended)
  - Join date

### ➕ Create Users
- **Create Employee Account** - Fill form with details
- **Create Chair Account** - Assign to executive team
- **Auto-generated passwords** - You set the password
- **Department assignment** - For employees

### 🗑️ Delete Users
- **Remove users** - Click delete button
- **Confirmation required** - Prevents accidental deletion
- **Admin accounts protected** - Cannot be deleted

### 📈 Statistics
- **Total Users** - Count of all employees + chairs
- **Total Employees** - Count by role
- **Total Chairs** - Executive count

### 🔍 Search & Filter
- **Search by email** - Real-time search
- **Search by name** - Fuzzy matching
- **Filter by role** - View specific role types

---

## 📋 Common Admin Tasks

### Create New Employee Account

1. Click **"Add New User"** button
2. Fill in details:
   - Email: `john@company.com`
   - Password: `EmpPassword123!`
   - Full Name: `John Doe`
   - Department: `Engineering`
3. Click **"Create User"**
4. Employee can now login with credentials

### Create New Chair Account

1. Click **"Add New User"** button
2. Fill in details:
   - Email: `chair@company.com`
   - Password: `ChairPassword123!`
   - Full Name: `Executive Chair`
   - Role: `Chair`
3. Click **"Create User"**
4. Chair can login (no additional secret needed for chairs)

### View All Employees

1. Click filter dropdown
2. Select **"Employees"**
3. View all employee accounts
4. Search by name/email

### View All Chairs

1. Click filter dropdown
2. Select **"Chairs"**
3. View all executive accounts

### Delete a User

1. Find user in list
2. Click **"Delete"** button
3. Confirm deletion
4. User account removed (cannot be recovered)

### Bulk Create Users

Use PowerShell script:

```powershell
# Create file: create-users.ps1

$users = @(
    @{ 
        email = "emp1@company.com"
        password = "Pass1"
        fullName = "Employee One"
        role = "employee"
        department = "Engineering"
    },
    @{ 
        email = "emp2@company.com"
        password = "Pass2"
        fullName = "Employee Two"
        role = "employee"
        department = "Sales"
    }
)

foreach ($user in $users) {
    $body = @{
        email = $user.email
        password = $user.password
        fullName = $user.fullName
        role = $user.role
        department = $user.department
        chairSecret = if ($user.role -eq "chair") { "ausdauer-chair-2025" } else { $null }
    } | ConvertTo-Json

    Invoke-WebRequest -Uri "http://localhost:3000/api/auth/register" `
      -Method Post `
      -ContentType "application/json" `
      -Body $body

    Write-Host "✅ Created: $($user.fullName)"
}
```

Run it:
```powershell
.\create-users.ps1
```

---

## 🔐 Admin Account Security

### Best Practices

✅ **DO:**
- Use strong password (12+ characters, mixed case, numbers, symbols)
- Keep admin secret key private
- Change default secret key immediately
- Use separate admin email (not shared)
- Log out when not using admin panel
- Review user list regularly
- Back up user data

❌ **DON'T:**
- Share admin credentials
- Use weak/simple passwords
- Keep default secret key
- Reuse admin password elsewhere
- Leave admin panel unattended
- Delete user accounts carelessly

### Admin Password Reset

If you lose admin password:

1. Create database backup
2. Delete admin user from MongoDB:
   ```mongodb
   db.users.deleteOne({ email: "admin@ausdauer.com", role: "admin" })
   ```
3. Create new admin account with new secret key
4. Update `.env.local` with new `ADMIN_SECRET_KEY`

---

## 📊 Admin Database Structure

### User Document

```json
{
  "_id": "ObjectId",
  "email": "admin@ausdauer.com",
  "password": "hashed_password",
  "fullName": "System Administrator",
  "role": "admin",
  "status": "active",
  "department": null,
  "avatar": null,
  "createdAt": "2025-12-07T10:00:00Z",
  "updatedAt": "2025-12-07T10:00:00Z"
}
```

### Query All Users

```mongodb
db.users.find({})
```

### Query Admins Only

```mongodb
db.users.find({ role: "admin" })
```

### Query Employees Only

```mongodb
db.users.find({ role: "employee" })
```

### Query Chairs Only

```mongodb
db.users.find({ role: "chair" })
```

---

## 🔗 Admin API Endpoints

### Create Admin

```
POST /api/auth/admin-register
Content-Type: application/json

{
  "email": "admin@ausdauer.com",
  "password": "Password123!",
  "fullName": "Admin Name",
  "adminSecret": "admin-super-secret-2025"
}
```

**Response:**
```json
{
  "message": "Admin user created successfully",
  "user": {
    "id": "ObjectId",
    "email": "admin@ausdauer.com",
    "fullName": "Admin Name",
    "role": "admin",
    "status": "active"
  },
  "token": "jwt_token"
}
```

### Get All Users

```
GET /api/users
Authorization: Bearer {token}
```

**Response:**
```json
[
  {
    "_id": "ObjectId",
    "email": "emp@company.com",
    "fullName": "Employee Name",
    "role": "employee",
    "department": "Engineering",
    "status": "active",
    "createdAt": "2025-12-07T10:00:00Z"
  }
]
```

### Delete User

```
DELETE /api/users/{userId}
Authorization: Bearer {token}
```

**Response:**
```json
{
  "message": "User deleted successfully"
}
```

### Update User Status

```
PATCH /api/users/{userId}
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": "inactive",
  "department": "New Department"
}
```

---

## 🛠️ Troubleshooting

### Can't Create Admin Account

**Error: "Invalid admin secret key"**
- Check secret key matches `.env.local`
- Ensure MongoDB is running
- Restart dev server

**Error: "User already exists"**
- Email already registered
- Use different email or delete existing admin

### Can't Login as Admin

**Error: "Invalid credentials"**
- Check email and password are correct
- Verify admin account was created
- Check role is "admin" in login form

**Redirects to login instead of admin**
- Token may be invalid
- Try logging out and logging back in
- Check browser localStorage

### Can't See Users in Admin Dashboard

**Check:**
- You're logged in as admin (role = "admin")
- MongoDB is running and has users
- Token is valid
- Check browser console for errors

---

## 📈 Admin Workflows

### Complete Setup Workflow

1. **Create Admin Account**
   - Use admin-register endpoint
   - Set strong password
   - Store credentials securely

2. **Login as Admin**
   - Visit /login
   - Select Admin role
   - Enter credentials

3. **Access Admin Dashboard**
   - View /admin
   - See statistics
   - Review user list

4. **Create Users**
   - Click "Add New User"
   - Create employees
   - Create chairs
   - Assign departments

5. **Monitor System**
   - Review user list regularly
   - Check user status
   - Delete inactive accounts

### Employee Onboarding

1. **Create Employee Account** (as admin)
   - Email: new.employee@company.com
   - Password: temporary password
   - Department: assigned dept

2. **Share Credentials** (securely)
   - Send email with login URL
   - Include email/password
   - Ask to change password

3. **Employee Login**
   - Visit /login
   - Select Employee role
   - Enter credentials
   - Access /employee dashboard

4. **Assign Tasks**
   - Have chair assign tasks
   - Employee sees assigned tasks
   - Employee updates progress

### Chair Onboarding

1. **Create Chair Account** (as admin)
   - Email: chair@company.com
   - Password: temporary password
   - Role: Chair

2. **Share Credentials** (securely)
   - Send login URL
   - Include email/password
   - Explain chair role

3. **Chair Setup**
   - Login with credentials
   - Access /chair dashboard
   - View all employees/tasks
   - Create and assign tasks

---

## 🎯 Next Steps

1. ✅ **Create admin account** - Use admin-register endpoint
2. ✅ **Login to admin dashboard** - Access /admin
3. ✅ **Create employee accounts** - Via admin panel
4. ✅ **Create chair accounts** - Via admin panel
5. ✅ **Verify users can login** - Test with created accounts
6. ✅ **Monitor system** - Review user list regularly

---

## 📞 Support

### Default Credentials for Testing

**Admin Account:**
```
Email: admin@ausdauer.com
Password: SuperSecureAdminPassword123!
Secret: admin-super-secret-2025
```

**Employee Account (create via admin):**
```
Email: employee@ausdauer.com
Password: emp123
```

**Chair Account (create via admin):**
```
Email: chair@ausdauer.com
Password: chair123
```

### Need Help?

1. Check this guide (ADMIN_SETUP_GUIDE.md)
2. Review EMPLOYEE_DATABASE_MANAGEMENT.md
3. Check SETUP_GUIDE.md for system setup
4. Review API endpoints in FEATURES.md

---

**✅ Your admin super user system is ready!**

**Remember:** Admin accounts have full power - use wisely! 🛡️

---

**Built with Security First** 🔐

