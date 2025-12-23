# 👥 Employee Database Management Guide

Complete guide for managing employees in Ausdauer Portal.

---

## 📊 Database Structure

### Employee Model Fields

```typescript
{
  _id: ObjectId,
  email: string (unique, required),
  password: string (hashed with bcryptjs),
  fullName: string (required),
  role: "employee" (always),
  department?: string (optional),
  avatar?: string (optional),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🚀 Quick Start: Set Up MongoDB

### Option 1: Docker (Recommended - Windows)

```powershell
# Install Docker Desktop from https://www.docker.com/products/docker-desktop

# Start MongoDB container
docker run -d -p 27017:27017 --name ausdauer-mongo mongo

# Verify it's running
docker ps

# Stop MongoDB
docker stop ausdauer-mongo

# Start again
docker start ausdauer-mongo
```

### Option 2: MongoDB Atlas (Cloud - Easiest)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create free tier cluster
4. Get connection string
5. Update `.env.local`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ausdauer-portal
   ```
6. Restart dev server: `npm run dev`

### Option 3: Local Installation

**Windows:**
1. Download: https://www.mongodb.com/try/download/community
2. Run installer and follow setup
3. MongoDB runs at `mongodb://localhost:27017` by default

**macOS:**
```bash
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get update
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

---

## 👤 Create Employee Accounts

### Method 1: Using Registration API (Recommended)

```powershell
# Create employee via API

$response = Invoke-WebRequest -Uri "http://localhost:3000/api/auth/register" `
  -Method Post `
  -ContentType "application/json" `
  -Body @{
    email = "john.doe@company.com"
    password = "SecurePassword123"
    fullName = "John Doe"
    role = "employee"
    department = "Engineering"
  } | ConvertFrom-Json

Write-Host "Employee created: $($response.user.email)"
Write-Host "Token: $($response.token)"
```

### Method 2: Using cURL

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jane.smith@company.com",
    "password": "SecurePass456",
    "fullName": "Jane Smith",
    "role": "employee",
    "department": "Sales"
  }'
```

### Method 3: Batch Create with Script

Create file `batch-create-employees.ps1`:

```powershell
# Employee list
$employees = @(
    @{ email = "emp1@company.com"; password = "Pass1"; fullName = "Employee One"; department = "Engineering" },
    @{ email = "emp2@company.com"; password = "Pass2"; fullName = "Employee Two"; department = "Sales" },
    @{ email = "emp3@company.com"; password = "Pass3"; fullName = "Employee Three"; department = "HR" },
    @{ email = "emp4@company.com"; password = "Pass4"; fullName = "Employee Four"; department = "Marketing" },
    @{ email = "emp5@company.com"; password = "Pass5"; fullName = "Employee Five"; department = "Engineering" }
)

$apiUrl = "http://localhost:3000/api/auth/register"

foreach ($emp in $employees) {
    $body = @{
        email = $emp.email
        password = $emp.password
        fullName = $emp.fullName
        role = "employee"
        department = $emp.department
    } | ConvertTo-Json

    try {
        $response = Invoke-WebRequest -Uri $apiUrl -Method Post -Body $body -ContentType "application/json"
        Write-Host "✅ Created: $($emp.fullName)" -ForegroundColor Green
    } catch {
        Write-Host "❌ Failed: $($emp.fullName)" -ForegroundColor Red
        Write-Host $_.Exception.Message
    }
}

Write-Host "`n✅ Batch creation complete!"
```

Run it:
```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
.\batch-create-employees.ps1
```

---

## 🔍 Query Employees

### Get All Employees

```powershell
$response = Invoke-WebRequest -Uri "http://localhost:3000/api/users" -Method Get | ConvertFrom-Json
$response | Format-Table -Property email, fullName, department, createdAt
```

Or directly via MongoDB:

```bash
# Using mongosh in Docker
docker exec -it ausdauer-mongo mongosh

# Inside MongoDB shell
use ausdauer-portal
db.users.find({ role: "employee" }).pretty()
```

### Get Specific Employee

```mongodb
db.users.findOne({ email: "john.doe@company.com" })
```

### Count Total Employees

```mongodb
db.users.countDocuments({ role: "employee" })
```

### Find by Department

```mongodb
db.users.find({ role: "employee", department: "Engineering" }).pretty()
```

---

## ✏️ Update Employee Information

### Update via Database

```powershell
# Using MongoDB directly
docker exec -it ausdauer-mongo mongosh

# In MongoDB shell
use ausdauer-portal
db.users.updateOne(
  { email: "john.doe@company.com" },
  { $set: { 
    department: "Product", 
    fullName: "John Smith" 
  }}
)
```

### Update via API (If Endpoint Exists)

```powershell
# Update user endpoint (if implemented)
$updateBody = @{
  fullName = "John Smith Updated"
  department = "Product"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/api/users/john.doe@company.com" `
  -Method Put `
  -Body $updateBody `
  -ContentType "application/json"
```

---

## 🗑️ Delete Employees

### Delete via MongoDB

```mongodb
# Single employee
db.users.deleteOne({ email: "john.doe@company.com" })

# Multiple employees
db.users.deleteMany({ department: "OldDept" })
```

### Warning: Cascading Deletes

When deleting an employee, consider:
1. **Tasks** - Reassign or archive
2. **Notifications** - Clean up
3. **Performance records** - Archive for history

---

## 📈 Employee Management Dashboard

### Key Metrics

Create a monitoring script `monitor-employees.ps1`:

```powershell
# Get employee statistics
$apiUrl = "http://localhost:3000/api/users"

$employees = Invoke-WebRequest -Uri $apiUrl -Method Get | ConvertFrom-Json

Write-Host "=== EMPLOYEE DATABASE STATISTICS ===" -ForegroundColor Cyan
Write-Host "Total Employees: $($employees.Count)" -ForegroundColor Green

# Group by department
$byDept = $employees | Group-Object -Property department

Write-Host "`nEmployees by Department:"
foreach ($dept in $byDept) {
    Write-Host "  $($dept.Name): $($dept.Count)" -ForegroundColor Yellow
}

# Show all
Write-Host "`nAll Employees:"
$employees | Format-Table -Property email, fullName, department, createdAt
```

---

## 🔐 Security Best Practices

### Password Management

✅ **DO:**
- Use strong passwords (12+ chars, mixed case, numbers, symbols)
- Use password manager for employee accounts
- Implement regular password changes
- Hash passwords with bcryptjs (already done in system)

❌ **DON'T:**
- Store plaintext passwords
- Use same password for multiple accounts
- Share passwords via email
- Reset passwords without verification

### Email Verification

Consider adding email verification:

```typescript
// Future enhancement
interface IUser extends Document {
  email: string;
  emailVerified?: boolean;
  emailVerificationToken?: string;
}
```

### Department & Role Management

```mongodb
# Find admins (if role-based system expanded)
db.users.find({ role: "admin" }).pretty()

# Find by multiple departments
db.users.find({ 
  department: { $in: ["Engineering", "Product"] },
  role: "employee"
})
```

---

## 📋 Common Tasks

### Bulk Import from CSV

Create `import-employees.ps1`:

```powershell
# Create CSV: employees.csv with columns: email, password, fullName, department

$csv = Import-Csv ".\employees.csv"

foreach ($row in $csv) {
    $body = @{
        email = $row.email
        password = $row.password
        fullName = $row.fullName
        role = "employee"
        department = $row.department
    } | ConvertTo-Json

    Invoke-WebRequest -Uri "http://localhost:3000/api/auth/register" `
      -Method Post `
      -Body $body `
      -ContentType "application/json"
}
```

### Export Employee List

```powershell
# Export to CSV
$employees = Invoke-WebRequest -Uri "http://localhost:3000/api/users" -Method Get | ConvertFrom-Json
$employees | Export-Csv -Path "employees_export.csv" -NoTypeInformation
Write-Host "✅ Exported to employees_export.csv"
```

### Disable/Deactivate Employee

Add status field (future enhancement):

```typescript
// In User model
status: {
  type: String,
  enum: ['active', 'inactive', 'suspended'],
  default: 'active'
}
```

Then query:
```mongodb
db.users.find({ role: "employee", status: "active" })
```

---

## 🔄 Database Backup & Restore

### Backup MongoDB

```powershell
# Create backup
docker exec ausdauer-mongo mongodump --out /dump

# Extract from container
docker cp ausdauer-mongo:/dump ./backup-$(Get-Date -Format "yyyy-MM-dd")

Write-Host "✅ Backup complete"
```

### Restore from Backup

```powershell
docker cp backup-2025-12-07 ausdauer-mongo:/dump
docker exec ausdauer-mongo mongorestore /dump
```

### Export as JSON

```powershell
# Export all users
docker exec ausdauer-mongo mongoexport \
  --db ausdauer-portal \
  --collection users \
  --out users.json

# Check result
Get-Content users.json | ConvertFrom-Json | Format-Table
```

---

## 🛠️ Troubleshooting

### Employee Can't Login

**Check Database:**
```mongodb
db.users.findOne({ email: "john.doe@company.com" })
```

**Verify:**
1. Email exists and matches exactly (case-insensitive)
2. Password is hashed (not plaintext)
3. Role is "employee"
4. Account not deleted

**Fix:**
```powershell
# Re-register if needed
$body = @{
    email = "john.doe@company.com"
    password = "NewPassword123"
    fullName = "John Doe"
    role = "employee"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/api/auth/register" `
  -Method Post `
  -Body $body `
  -ContentType "application/json"
```

### MongoDB Connection Issues

```powershell
# Check if MongoDB is running
docker ps | grep mongo

# If not running, restart
docker start ausdauer-mongo

# Check logs
docker logs ausdauer-mongo

# Verify connection
docker exec ausdauer-mongo mongosh --eval "db.adminCommand('ping')"
```

### Duplicate Email Error

```mongodb
# Check for duplicates
db.users.find({ email: "john@company.com" })

# Remove duplicate
db.users.deleteOne({ 
  email: "john@company.com", 
  _id: ObjectId("...") 
})
```

---

## 📊 Advanced Queries

### Get Employee with Task Statistics

```mongodb
db.aggregate([
  { $match: { role: "employee" } },
  {
    $lookup: {
      from: "tasks",
      localField: "_id",
      foreignField: "assignedTo",
      as: "tasks"
    }
  },
  {
    $project: {
      email: 1,
      fullName: 1,
      taskCount: { $size: "$tasks" }
    }
  }
])
```

### Find Most Active Department

```mongodb
db.aggregate([
  { $match: { role: "employee" } },
  { $group: { 
    _id: "$department", 
    count: { $sum: 1 } 
  }},
  { $sort: { count: -1 } }
])
```

### Get New Hires (Last 30 Days)

```javascript
const thirtyDaysAgo = new Date();
thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

db.users.find({
  role: "employee",
  createdAt: { $gte: thirtyDaysAgo }
}).pretty()
```

---

## 🎯 Next Steps

1. ✅ **Set up MongoDB** - Choose Option 1, 2, or 3
2. ✅ **Create employees** - Use registration API
3. ✅ **Verify in database** - Check MongoDB collections
4. ✅ **Test login** - Try employee login at /login
5. ✅ **Assign tasks** - Chairs assign tasks to employees
6. ✅ **Monitor performance** - View leaderboard

---

## 📞 Support

### Check System Status

```powershell
# MongoDB status
docker ps | grep mongo

# Dev server status
# http://localhost:3000 (should load)

# API test
curl http://localhost:3000/api/users
```

### View Logs

```powershell
# Dev server logs (check terminal)
npm run dev

# MongoDB logs
docker logs -f ausdauer-mongo
```

### Reset Everything

```powershell
# Stop containers
docker stop ausdauer-mongo

# Remove database
docker rm ausdauer-mongo

# Start fresh
docker run -d -p 27017:27017 --name ausdauer-mongo mongo
```

---

**✅ Your employee database is now manageable!**
