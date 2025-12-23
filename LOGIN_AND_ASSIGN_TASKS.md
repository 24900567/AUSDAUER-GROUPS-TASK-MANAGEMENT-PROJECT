# 📖 How to Login & Assign Tasks

Complete step-by-step guide for login and task assignment.

---

## 🔑 Part 1: LOGIN

### Step 1: Go to Login Page

Open in your browser:
```
http://localhost:3000/login
```

You'll see the **Mission Control** login page.

---

### Step 2: Choose Your Role

On the login page, select one of three roles:

#### Option A: Employee Login
```
Email:    employee@ausdauer.com
Password: Emp@123456
Role:     Employee (select from dropdown)
Click:    "Launch Mission"
```

#### Option B: Chair Login (Executive)
```
Email:    chair@ausdauer.com
Password: Chair@123456
Role:     Chair (select from dropdown)
Click:    "Launch Mission"
```

#### Option C: Admin Login (Manager)
```
Email:    admin@ausdauer.com
Password: Admin@123456
Role:     Admin (select from dropdown)
Click:    "Launch Mission"
```

---

### Step 3: After Login

After successful login, you'll be redirected to your dashboard:

- **Employee** → `/employee` dashboard
- **Chair** → `/chair` dashboard
- **Admin** → `/admin` dashboard

---

## 📋 Part 2: ASSIGN TASKS (Chair Only)

### Who Can Assign Tasks?

**Only Chairs (Executives) can assign tasks to employees.**

If you're logged in as **Chair**, follow these steps:

---

### Step 1: Access Chair Dashboard

After logging in as Chair:
```
You're automatically redirected to:
http://localhost:3000/chair
```

### Step 2: Create a New Task

On the Chair dashboard:

```
┌─────────────────────────────────┐
│  Chair Control Center           │
│                                 │
│  [Create Task Button]  ← Click  │
└─────────────────────────────────┘
```

**Or navigate to:**
```
/chair (main dashboard)
```

### Step 3: Fill Task Form

When creating a task, fill in:

```
Task Title:
┌──────────────────────────────────┐
│ "Design Landing Page"             │
└──────────────────────────────────┘

Task Description:
┌──────────────────────────────────┐
│ "Create responsive landing page" │
│ "with hero section and features" │
└──────────────────────────────────┘

Assign To (Employee):
┌──────────────────────────────────┐
│ Select: John Doe                 │
└──────────────────────────────────┘

Priority:
┌──────────────────────────────────┐
│ ○ Low                            │
│ ○ Medium                         │
│ ◉ High                           │
│ ○ Critical                       │
└──────────────────────────────────┘

Deadline:
┌──────────────────────────────────┐
│ 2025-12-15                       │
└──────────────────────────────────┘
```

### Step 4: Save Task

Click **"Create Task"** button

```
✅ Task created successfully!
```

The task is now assigned to the employee.

---

## 👤 Part 3: EMPLOYEE VIEW

### After Employee Login

Employee sees their dashboard:
```
http://localhost:3000/employee
```

### What Employee Sees

**Dashboard shows:**
- 📋 All assigned tasks
- ⏱️ Task deadlines
- 📊 Progress bars
- ⚡ Task priority
- 📝 Task comments

### Employee Can:

1. **View Task Details**
   - Click on task card
   - See full description
   - View deadline
   - Check priority

2. **Update Progress**
   - Change progress bar (0-100%)
   - Update status (Pending → In Progress → Completed)

3. **Add Comments**
   - Click "Add Comment"
   - Type comment
   - Submit

4. **View Leaderboard**
   - Navigate to `/chair/leaderboard`
   - See performance rankings

---

## 📊 Task Status Flow

### Task Lifecycle

```
┌─────────────────────────────────────┐
│ CREATED (by Chair)                  │
│ Status: Pending                     │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│ ASSIGNED (to Employee)              │
│ Employee sees task in dashboard     │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│ IN PROGRESS (Employee updates)      │
│ Progress bar increases (0-100%)     │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│ COMPLETED (Employee marks done)     │
│ Task archived, leaderboard updates  │
└─────────────────────────────────────┘
```

---

## 🎯 Quick Reference

### Login URLs
```
Login Page:  http://localhost:3000/login
Employee:    http://localhost:3000/employee
Chair:       http://localhost:3000/chair
Admin:       http://localhost:3000/admin
```

### Default Credentials

**Employee:**
```
Email:    employee@ausdauer.com
Password: Emp@123456
Role:     Employee
```

**Chair:**
```
Email:    chair@ausdauer.com
Password: Chair@123456
Role:     Chair
```

**Admin:**
```
Email:    admin@ausdauer.com
Password: Admin@123456
Role:     Admin
```

---

## 🔄 Workflow Example

### Example: Assigning a Task

**Step 1: Chair Logs In**
```
Email:    chair@ausdauer.com
Password: Chair@123456
Role:     Chair
↓
Sees: /chair dashboard
```

**Step 2: Chair Creates Task**
```
Title:     "Build API Endpoint"
Desc:      "Create user authentication endpoint"
Assign To: John Doe (Employee)
Priority:  High
Deadline:  Dec 15, 2025
↓
Click: "Create Task"
```

**Step 3: Employee Gets Notification**
```
Employee logs in
↓
Sees new task in /employee dashboard
↓
Task shows:
  - Title: "Build API Endpoint"
  - Deadline: Dec 15
  - Priority: High (red badge)
  - Progress: 0%
```

**Step 4: Employee Updates Task**
```
Employee clicks task
↓
Changes:
  - Progress: 0% → 50%
  - Status: Pending → In Progress
  - Adds comment: "Started working on auth"
↓
Saves changes
```

**Step 5: Chair Monitors**
```
Chair logs in
↓
Sees task progress updated
↓
Can monitor team performance
↓
Task status: In Progress (50% done)
```

**Step 6: Employee Completes**
```
Employee marks task:
  - Progress: 100%
  - Status: Completed
↓
Task moves to completed section
↓
Leaderboard updates
↓
Employee performance score increases
```

---

## ⚙️ Task Features

### Task Properties

```
Title:            Task name
Description:      Details about task
Assigned To:      Employee name
Assigned By:      Chair name
Priority:         Low/Medium/High/Critical
Status:           Pending/In Progress/Completed
Deadline:         Due date
Progress:         0-100% completion
Comments:         Task discussion thread
Created Date:     When task was created
Updated Date:     Last modified
```

### Priority Levels

```
LOW      = Blue badge     = Less urgent
MEDIUM   = Yellow badge   = Normal priority
HIGH     = Orange badge   = Important
CRITICAL = Red badge      = Urgent/Blocking
```

### Status Options

```
PENDING       = Task created, waiting to start
IN PROGRESS   = Employee is working on it
COMPLETED     = Task finished
OVERDUE       = Passed deadline without completion
```

---

## 🔍 View Tasks

### As Employee

**See your tasks:**
```
1. Login as employee
2. Go to /employee
3. View all assigned tasks
4. Click to expand details
5. Update progress
```

### As Chair

**See all team tasks:**
```
1. Login as chair
2. Go to /chair
3. View team tasks
4. Monitor progress
5. Create new tasks
```

### Filter Tasks

**By Status:**
- All Tasks
- Pending
- In Progress
- Completed
- Overdue

**By Priority:**
- Low
- Medium
- High
- Critical

---

## 💬 Task Comments

### Add Comment to Task

**As Employee:**
```
1. Open task
2. Scroll to Comments section
3. Click "Add Comment"
4. Type your message
5. Click "Post Comment"
```

**Comment includes:**
- Your name
- Comment text
- Timestamp
- Can be edited/deleted

**Example Comments:**
```
"Started the design work"
"Waiting for design feedback"
"Almost done, reviewing code"
"Task completed and tested"
```

---

## 📊 Performance Tracking

### Leaderboard

**View performance:**
```
Go to: /chair/leaderboard
```

**See:**
- Employee rankings
- Tasks completed count
- On-time completion %
- Performance score
- Medal rankings (🥇 🥈 🥉)

### Improve Performance

As Employee:
- Complete tasks on time
- Maintain high progress
- Communicate via comments
- Meet deadlines

---

## 🚨 Troubleshooting

### Can't Login?

**Check:**
1. Email is correct (case-insensitive)
2. Password is correct
3. Selected the right role
4. MongoDB is running

**If still not working:**
- Try logging out first
- Clear browser cache
- Check `/login` page loads

### Can't See Tasks?

**If Employee:**
- Chair must create & assign tasks
- Check /employee dashboard
- Refresh page

**If Chair:**
- Create a task first
- Go to /chair dashboard
- View team overview

### Can't Assign Task?

**Check:**
1. You're logged in as Chair
2. Task form all filled
3. Employee selected
4. MongoDB running

---

## 🎯 Common Tasks

### Create a Task (Chair)
```
1. Login as chair
2. Go to /chair
3. Click "Create Task"
4. Fill form details
5. Select employee
6. Click "Create Task"
7. ✅ Done!
```

### Update Task Progress (Employee)
```
1. Login as employee
2. Go to /employee
3. Click on task
4. Drag progress bar or enter %
5. Select status
6. Click "Save"
7. ✅ Done!
```

### Add Comment (Any)
```
1. Open task
2. Scroll to comments
3. Click "Add Comment"
4. Type message
5. Click "Post"
6. ✅ Done!
```

### Delete Task (Chair)
```
1. Login as chair
2. Go to /chair
3. Find task
4. Click "Delete"
5. Confirm deletion
6. ✅ Done!
```

---

## 📱 Mobile View

### On Mobile

The app is responsive:
- Tasks display in mobile format
- Touch-friendly buttons
- Swipe to navigate
- All features available

---

## 🎊 You're Ready!

**Now you can:**
✅ Login as any role  
✅ Create tasks (as Chair)  
✅ Assign to employees  
✅ Track progress  
✅ Manage tasks  

**Start using the system now!** 🚀

---

**Questions?** See other documentation:
- ADMIN_QUICK_START.md
- ADMIN_SETUP_GUIDE.md
- START_HERE_ADMIN.md

