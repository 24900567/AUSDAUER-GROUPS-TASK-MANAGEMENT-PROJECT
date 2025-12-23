# 🗄️ Setup MongoDB

MongoDB is required for the application to work. Choose one of the options below:

---

## Option 1: MongoDB Atlas (Recommended - Cloud, No Installation)

### Step 1: Create Free Account
1. Go to: https://www.mongodb.com/cloud/atlas
2. Click **"Sign Up"**
3. Create account with email/password
4. Verify email

### Step 2: Create Free Cluster
1. Click **"Create"** on left sidebar
2. Select **"Free"** tier
3. Choose region closest to you
4. Click **"Create Cluster"**
5. Wait 3-5 minutes for cluster to deploy

### Step 3: Create Database User
1. Go to **"Security" → "Database Access"**
2. Click **"Add New Database User"**
3. Set:
   - **Username**: `ausdauer`
   - **Password**: `AusdauerMongo123!` (or your choice)
4. Click **"Add User"**

### Step 4: Whitelist IP Address
1. Go to **"Security" → "Network Access"**
2. Click **"Add IP Address"**
3. Select **"Allow Access from Anywhere"** (for development)
4. Click **"Confirm"**

### Step 5: Get Connection String
1. Go to **"Database"** section
2. Click **"Connect"** on your cluster
3. Select **"Drivers"**
4. Copy the connection string

### Step 6: Update .env.local
Open `.env.local` and replace MongoDB URI:

```env
MONGODB_URI=mongodb+srv://ausdauer:AusdauerMongo123!@cluster0.xxxxx.mongodb.net/ausdauer-portal?retryWrites=true&w=majority
```

Replace:
- `ausdauer` with your username
- `AusdauerMongo123!` with your password
- `cluster0.xxxxx` with your actual cluster name

### Step 7: Restart Server
```powershell
# Stop current dev server (Ctrl+C)
# Then restart:
npm run dev
```

---

## Option 2: MongoDB Community Edition (Local Installation)

### For Windows:

#### Step 1: Download
1. Go to: https://www.mongodb.com/try/download/community
2. Select:
   - **Version**: Latest
   - **Platform**: Windows
   - **Package**: MSI
3. Click **Download**

#### Step 2: Install
1. Run the `.msi` installer
2. Click **Next** through setup
3. Check **"Install MongoDB as a Service"**
4. Complete installation
5. MongoDB will start automatically

#### Step 3: Verify Installation
Open PowerShell and run:
```powershell
mongod --version
```

You should see version info.

#### Step 4: Update .env.local
Already set correctly:
```env
MONGODB_URI=mongodb://localhost:27017/ausdauer-portal
```

#### Step 5: Restart Server
```powershell
npm run dev
```

---

## Option 3: Docker (Container Installation)

### Prerequisites
- Docker Desktop installed and running

### Step 1: Run MongoDB Container
```powershell
docker run -d `
  --name mongodb `
  -p 27017:27017 `
  -e MONGO_INITDB_ROOT_USERNAME=ausdauer `
  -e MONGO_INITDB_ROOT_PASSWORD=AusdauerMongo123! `
  mongo:latest
```

### Step 2: Update .env.local
```env
MONGODB_URI=mongodb://ausdauer:AusdauerMongo123!@localhost:27017/ausdauer-portal?authSource=admin
```

### Step 3: Restart Server
```powershell
npm run dev
```

### Stop MongoDB Container Later
```powershell
docker stop mongodb
docker rm mongodb
```

---

## Quick Test

After setup, test the connection:

```powershell
# Restart server
npm run dev

# Open browser
http://localhost:3000/login
```

Try logging in with:
```
Email:    employee@ausdauer.com
Password: Emp@123456
Role:     Employee
```

If login works, MongoDB is connected! ✅

---

## Troubleshooting

### "MongoDB is not running"
- **Option 1**: Check MongoDB Atlas cluster is deployed
- **Option 2**: Check MongoDB service is running (Windows Services)
- **Option 3**: Check Docker container is running

### "Connection refused on port 27017"
- MongoDB not running locally
- Use MongoDB Atlas instead (Option 1)

### "Authentication failed"
- Check username/password in `.env.local`
- Ensure user created in MongoDB Atlas
- Ensure IP whitelist includes your IP

### "Cannot connect to cluster"
- Check network connectivity
- Verify whitelist IP in MongoDB Atlas
- Try adding `0.0.0.0/0` to allow all IPs (development only)

---

## Recommended: MongoDB Atlas

We recommend **MongoDB Atlas** (Option 1) because:
- ✅ No local installation needed
- ✅ Free tier (500 MB storage)
- ✅ Cloud-based (access from anywhere)
- ✅ Easy to scale later
- ✅ Automatic backups

---

## Next Steps

1. Choose and complete setup above
2. Verify connection in browser
3. Create admin account (see ADMIN_QUICK_START.md)
4. Create employees and chairs
5. Start assigning tasks

**Need help?** Check the error messages in the browser or server logs.

