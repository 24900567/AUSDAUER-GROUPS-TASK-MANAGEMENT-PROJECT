# 🚀 AUSDAUER PORTAL - Complete Setup & Usage Guide

## ✅ Project Successfully Created!

Your mission-control themed task management portal is now ready for deployment. The application is running at **http://localhost:3000**.

---

## 📋 Quick Start

### 1. **Start the Application**
The development server is already running on:
- **Local**: http://localhost:3000
- **Network**: http://192.168.56.1:3000

### 2. **Set Up MongoDB**

#### Option A: Using Docker (Recommended)
```powershell
docker run -d -p 27017:27017 --name ausdauer-mongo mongo
```

#### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Update `MONGODB_URI` in `.env.local` with your connection string

#### Option C: Local MongoDB Installation
- Windows: Download from https://www.mongodb.com/try/download/community
- macOS: `brew install mongodb-community`
- Linux: `sudo apt-get install mongodb`

### 3. **Create Default Users (First Time)**

Once MongoDB is running, you need to create test users. Use this PowerShell script:

```powershell
# Create a file named: seed-db.ps1
$apiUrl = "http://localhost:3000/api/auth/register"

# Create Chair User
$chairData = @{
    email = "chair@ausdauer.com"
    password = "chair123"
    fullName = "Executive Chair"
    role = "chair"
    chairSecret = "ausdauer-chair-2025"
} | ConvertTo-Json

# Create Employee User
$employeeData = @{
    email = "employee@ausdauer.com"
    password = "emp123"
    fullName = "Employee One"
    role = "employee"
} | ConvertTo-Json

Invoke-WebRequest -Uri $apiUrl -Method Post -Body $chairData -ContentType "application/json"
Invoke-WebRequest -Uri $apiUrl -Method Post -Body $employeeData -ContentType "application/json"

Write-Host "Users created successfully!"
```

Or use curl:

```bash
# Create Chair
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"chair@ausdauer.com",
    "password":"chair123",
    "fullName":"Executive Chair",
    "role":"chair",
    "chairSecret":"ausdauer-chair-2025"
  }'

# Create Employee
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"employee@ausdauer.com",
    "password":"emp123",
    "fullName":"Employee One",
    "role":"employee"
  }'
```

---

## 🎯 User Workflows

### **EMPLOYEE DASHBOARD**

#### Login
1. Go to `/login`
2. Email: `employee@ausdauer.com`
3. Password: `emp123`
4. Role: `Employee`
5. Click "Launch Mission"

#### What You Can Do:
- ✅ View only **your assigned tasks**
- ✅ Update **progress** (0-100%)
- ✅ Change **status** (Pending → In Progress → Completed)
- ✅ Add **comments** for feedback
- ✅ See **deadline countdown**
- ✅ View **priority levels** (Low, Medium, High, Critical)
- ✅ Monitor **task progress bars**
- ❌ Cannot create, delete, or reassign tasks

#### Dashboard Features:
- Stats cards: Total, Pending, In Progress, Completed, Overdue tasks
- Filter tasks by status
- Expandable task cards with comments section
- Real-time notifications

---

### **CHAIR COMMAND CENTER**

#### Login
1. Go to `/login`
2. Email: `chair@ausdauer.com`
3. Password: `chair123`
4. Role: `Chair`
5. **Secret Code**: `ausdauer-chair-2025` ← This is the extra security!
6. Click "Launch Mission"

#### What You Can Do:
- ✅ View **ALL** tasks in the organization
- ✅ **Create** new tasks
- ✅ **Assign** tasks to employees
- ✅ Set **deadlines** and **priorities**
- ✅ **Update** task status and priority
- ✅ **Delete** tasks
- ✅ Access **Team Overview** dashboard
- ✅ View **Performance Leaderboard**
- ✅ Filter tasks by status
- ✅ See comprehensive analytics

#### Chair Features:

**1. Create New Task**
- Click "New Task" button
- Fill in:
  - Task Title
  - Description
  - Priority (Low/Medium/High/Critical)
  - Deadline (date + time)
  - Assign to (select multiple employees)
- Submit → Notifications automatically sent

**2. Team Overview** (`/chair/team`)
- Team health status (Excellent/Good/Needs Attention)
- Total team members
- Tasks assigned vs completed
- Completion rate percentage
- Team insights and metrics

**3. Performance Leaderboard** (`/chair/leaderboard`)
- Rankings of all employees by performance score
- Tasks completed per person
- On-time completion percentage
- Performance scoring system

---

## 🏗️ Project Architecture

### **Frontend (Next.js + React)**
```
src/app/
├── page.tsx              # Landing page with features
├── login/page.tsx        # Employee/Chair login
├── signup/page.tsx       # Registration page
├── employee/page.tsx     # Employee dashboard
└── chair/
    ├── page.tsx          # Chair command center
    ├── team/page.tsx     # Team overview
    └── leaderboard/page.tsx  # Performance rankings
```

### **Backend (Next.js API Routes)**
```
src/app/api/
├── auth/
│   ├── login/route.ts     # Login (email + password)
│   └── register/route.ts  # Register (with chair secret)
├── tasks/
│   ├── route.ts           # GET all/POST create
│   └── [id]/route.ts      # PUT update/DELETE
├── notifications/route.ts # GET/PATCH notifications
├── leaderboard/route.ts   # GET performance rankings
└── users/route.ts         # GET employees list
```

### **Database Models (MongoDB)**
```
User
├── email (unique)
├── password (hashed)
├── fullName
├── role (employee | chair)
└── avatar

Task
├── title
├── description
├── assignedTo (array of users)
├── assignedBy (chair)
├── priority (low | medium | high | critical)
├── status (pending | in-progress | completed | overdue)
├── deadline
├── progress (0-100)
├── comments (array)
└── googleEventId (optional)

Performance
├── userId
├── tasksCompleted
├── totalTasksAssigned
├── averageCompletionTime
├── score
└── onTimeCompletion %

Notification
├── userId
├── type (task-assigned | priority-changed | deadline-approaching)
├── message
├── taskId
└── read (boolean)
```

---

## 🔐 Security Features

### **Chair Secret Password**
- Chairs must provide an additional secret code during login
- Default: `ausdauer-chair-2025`
- Change in `.env.local`: `CHAIR_SECRET_PASS=your-secret`

### **Password Encryption**
- All passwords hashed with BCrypt
- Salted with 10 rounds
- Secure comparison prevents timing attacks

### **JWT Authentication**
- Token-based authentication
- 7-day expiration
- Verified on every API call
- Role-based access control

### **Authorization Checks**
- Employees can only view their own tasks
- Only chairs can create/delete tasks
- Checked at API endpoint level
- No cross-user data leakage

---

## 🎨 UI/UX Design System

### **Theme**
- **Name**: Mission Control
- **Palette**: Dark theme with blue/purple/pink gradients
- **Components**: Glassmorphism with backdrop blur
- **Animations**: Smooth Framer Motion transitions

### **Color Coding**
| Status | Color | Meaning |
|--------|-------|---------|
| Priority: Low | Blue | Standard task |
| Priority: Medium | Yellow | Standard task |
| Priority: High | Orange | Urgent |
| Priority: Critical | Red | Emergency |
| Status: Pending | Gray | Not started |
| Status: In Progress | Purple | Active |
| Status: Completed | Green | Done |
| Status: Overdue | Red | Missed deadline |

### **Interactive Elements**
- Hover effects with scale/shadow changes
- Click animations with haptic feedback
- Expandable cards for details
- Real-time progress updates
- Smooth page transitions

---

## 📊 Key Features Explained

### **Progress Tracking**
- Visual progress bar for each task
- Percentage display (0-100%)
- Animated fill from left to right
- Color gradient matching priority

### **Deadline Countdown**
- Days remaining calculation
- Color-coded:
  - Green: 3+ days remaining
  - Yellow: 1-2 days remaining
  - Red: Overdue or due today
- Automatic status update when deadline passes

### **Notifications**
Employees receive notifications for:
- 🆕 Task assignment
- ⚠️ Priority changes
- ⏰ Deadline approaching (24 hours before)
- ✅ Completion confirmation

### **Comments System**
- Leave feedback on tasks
- See all comments in chronological order
- Display commenter name and date
- Add multiple comments to same task

### **Performance Scoring**
Calculated based on:
- Tasks completed
- On-time completion rate
- Average completion speed
- Task complexity

---

## 🚀 Advanced Features (Optional)

### **Google Calendar Integration**
To enable calendar syncing:

1. Get Google API credentials:
   - Go to https://console.cloud.google.com
   - Create new project
   - Enable Google Calendar API
   - Create OAuth credentials

2. Update `.env.local`:
   ```env
   GOOGLE_CLIENT_ID=your_client_id
   GOOGLE_CLIENT_SECRET=your_client_secret
   GOOGLE_CALENDAR_API_KEY=your_api_key
   ```

3. Task deadlines will sync as calendar events

### **Email Notifications**
To enable email alerts:

1. Update `.env.local`:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ```

2. Users get email notifications for:
   - New task assignments
   - Priority changes
   - Deadline reminders

---

## 🔧 Development Commands

```powershell
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Type checking
npx tsc --noEmit
```

---

## 📱 Device Support

- ✅ Desktop (1920px+)
- ✅ Laptop (1366px-1920px)
- ✅ Tablet (768px-1366px)
- ✅ Mobile (320px-768px)

All layouts are responsive with touch-friendly controls.

---

## 🐛 Troubleshooting

### **MongoDB Connection Error**
```
Error: ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB service or update MONGODB_URI in .env.local

### **Chair Login Fails with "Invalid Secret"**
**Solution**: Check CHAIR_SECRET_PASS matches in .env.local and login form

### **Tasks Not Showing**
**Solution**: 
1. Make sure you're logged in as correct role
2. Employees only see assigned tasks
3. Clear browser cache: Ctrl+Shift+Delete

### **Styles Not Loading**
**Solution**: 
1. Clear .next folder: `rm -r .next`
2. Rebuild: `npm run build`
3. Restart dev server: `npm run dev`

---

## 📈 Deployment

### **Vercel (Recommended)**
1. Push code to GitHub
2. Connect repo to Vercel
3. Set environment variables in Vercel dashboard
4. Auto-deploys on push

### **Docker**
```powershell
# Build image
docker build -t ausdauer-portal .

# Run container
docker run -p 3000:3000 -e MONGODB_URI=your_uri ausdauer-portal
```

### **Self-Hosted**
```powershell
npm run build
npm start
```

---

## 📞 Support & Documentation

- **GitHub**: [Your repo URL]
- **Issues**: Create GitHub issues for bugs
- **Docs**: Full API documentation in `/docs`
- **Email**: support@ausdauer.com

---

## 📝 License

© 2025 Ausdauer Groups. All rights reserved.

**Built with Mission Control Precision** 🚀

---

## 🎯 Next Steps

1. ✅ Start the development server (already running)
2. ✅ Set up MongoDB
3. ✅ Create default users using the seed script
4. 🔄 Log in and explore the dashboards
5. 🎨 Customize branding in components
6. 📊 Integrate Google Calendar (optional)
7. 🚀 Deploy to production

**Happy mission controlling!** 🚀
