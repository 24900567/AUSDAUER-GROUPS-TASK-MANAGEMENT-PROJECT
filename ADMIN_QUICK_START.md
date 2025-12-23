# 🚀 Super User (Admin) Quick Start

## In 5 Minutes - Set Up Admin & Create Users

---

## 🔑 Step 1: Create Admin Account

### PowerShell:
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/api/auth/admin-register" `
  -Method Post `
  -ContentType "application/json" `
  -Body (@{
    email = "admin@ausdauer.com"
    password = "Admin@123456"
    fullName = "Super Admin"
    adminSecret = "admin-super-secret-2025"
  } | ConvertTo-Json)

Write-Host "✅ Admin created! Go to http://localhost:3000/login"
```

### cURL:
```bash
curl -X POST http://localhost:3000/api/auth/admin-register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"admin@ausdauer.com",
    "password":"Admin@123456",
    "fullName":"Super Admin",
    "adminSecret":"admin-super-secret-2025"
  }'
```

---

## 👤 Step 2: Login as Admin

1. Go to **http://localhost:3000/login**
2. Email: `admin@ausdauer.com`
3. Password: `Admin@123456`
4. Role: **Admin** (dropdown)
5. Click **"Launch Mission"**
6. You're now in **Admin Control Center** 🎉

---

## 👥 Step 3: Create Employee Accounts

In Admin Dashboard:

1. Click **"Add New User"** button
2. Fill form:
   - Email: `emp1@company.com`
   - Full Name: `Employee One`
   - Password: `Emp@123456`
   - Role: **Employee**
   - Department: `Engineering` (optional)
3. Click **"Create User"**
4. ✅ Done! Employee can now login

---

## 💼 Step 4: Create Chair Accounts

In Admin Dashboard:

1. Click **"Add New User"** button
2. Fill form:
   - Email: `chair1@company.com`
   - Full Name: `Chair One`
   - Password: `Chair@123456`
   - Role: **Chair**
3. Click **"Create User"**
4. ✅ Done! Chair can now login

---

## 📋 Admin Dashboard Features

Once logged in as admin, you have:

✅ **View all users** - Employees & Chairs  
✅ **Search users** - By email or name  
✅ **Filter by role** - Show specific roles  
✅ **Create users** - Add new employees/chairs  
✅ **Delete users** - Remove accounts  
✅ **View stats** - Total users, employees, chairs  

---

## 🔑 Default Credentials

### Admin:
```
Email: admin@ausdauer.com
Password: Admin@123456
Secret: admin-super-secret-2025
```

### Test Employee:
```
Email: emp1@company.com
Password: Emp@123456
```

### Test Chair:
```
Email: chair1@company.com
Password: Chair@123456
```

---

## 📊 What Each Role Can Do

### 👑 ADMIN
- ✅ View all users (employees & chairs)
- ✅ Create users
- ✅ Delete users
- ✅ Manage user status
- ✅ Assign departments
- ✅ Access admin dashboard

### 👤 EMPLOYEE
- ✅ View assigned tasks
- ✅ Update task progress
- ✅ Add comments to tasks
- ✅ View leaderboard
- ✅ See task deadlines

### 💼 CHAIR
- ✅ View ALL employees
- ✅ View ALL tasks
- ✅ Create tasks
- ✅ Assign tasks to employees
- ✅ Set priorities & deadlines
- ✅ View team performance
- ✅ View leaderboard

---

## 🛠️ Bulk Create Users Script

Save as `create-users.ps1`:

```powershell
$employees = @(
    @{ email = "john@company.com"; password = "Pass1"; fullName = "John Doe"; department = "Engineering" },
    @{ email = "jane@company.com"; password = "Pass2"; fullName = "Jane Smith"; department = "Sales" },
    @{ email = "bob@company.com"; password = "Pass3"; fullName = "Bob Johnson"; department = "Marketing" }
)

$chairs = @(
    @{ email = "chair1@company.com"; password = "ChairPass1"; fullName = "Executive Chair 1" },
    @{ email = "chair2@company.com"; password = "ChairPass2"; fullName = "Executive Chair 2" }
)

# Create employees
foreach ($emp in $employees) {
    Invoke-WebRequest -Uri "http://localhost:3000/api/auth/register" `
      -Method Post `
      -ContentType "application/json" `
      -Body (@{
        email = $emp.email
        password = $emp.password
        fullName = $emp.fullName
        role = "employee"
        department = $emp.department
      } | ConvertTo-Json)
    Write-Host "✅ Created employee: $($emp.fullName)"
}

# Create chairs
foreach ($chair in $chairs) {
    Invoke-WebRequest -Uri "http://localhost:3000/api/auth/register" `
      -Method Post `
      -ContentType "application/json" `
      -Body (@{
        email = $chair.email
        password = $chair.password
        fullName = $chair.fullName
        role = "chair"
        chairSecret = "ausdauer-chair-2025"
      } | ConvertTo-Json)
    Write-Host "✅ Created chair: $($chair.fullName)"
}

Write-Host "`n✅ All users created!"
```

Run it:
```powershell
.\create-users.ps1
```

---

## 🔗 Quick Links

- **Admin Dashboard**: http://localhost:3000/admin
- **Login Page**: http://localhost:3000/login
- **Employee Dashboard**: http://localhost:3000/employee
- **Chair Dashboard**: http://localhost:3000/chair
- **Full Setup Guide**: See ADMIN_SETUP_GUIDE.md

---

## 📞 Common Questions

**Q: How do I change the admin secret?**  
A: Edit `.env.local` and set `ADMIN_SECRET_KEY=your-new-secret`

**Q: Can I delete an admin account?**  
A: No, admin accounts are protected from deletion.

**Q: Can I create multiple admin accounts?**  
A: Yes, use the same admin-register endpoint with different email.

**Q: How do employees login?**  
A: Go to /login, select "Employee" role, enter credentials.

**Q: How do chairs login?**  
A: Go to /login, select "Chair" role, enter email/password.

---

## ✅ You're All Set!

**Next steps:**
1. ✅ Create admin account
2. ✅ Login to admin dashboard
3. ✅ Create employee accounts
4. ✅ Create chair accounts
5. ✅ Share credentials with team
6. ✅ Start assigning tasks!

---

**Need help?** See ADMIN_SETUP_GUIDE.md for detailed instructions.

**Let's go!** 🚀
