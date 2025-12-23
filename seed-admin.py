#!/usr/bin/env python3
import requests
import json
import sys
import time

# Server URL
SERVER_URL = "http://localhost:3000"
ADMIN_REGISTER_URL = f"{SERVER_URL}/api/auth/admin-register"

# Admin credentials
admin_data = {
    "email": "admin@ausdauer.com",
    "password": "Admin@123456",
    "fullName": "Super Admin",
    "adminSecret": "admin-super-secret-2025"
}

print("⏳ Waiting for server to start...")
time.sleep(3)

print("\n📝 Creating admin account...")
print(f"   URL: {ADMIN_REGISTER_URL}")

try:
    response = requests.post(
        ADMIN_REGISTER_URL,
        json=admin_data,
        headers={"Content-Type": "application/json"},
        timeout=30
    )
    
    print(f"\n📊 Status Code: {response.status_code}")
    
    if response.status_code == 201 or response.status_code == 200:
        print("✅ Admin account created successfully!" )
        result = response.json()
        print("\n📋 Response:")
        print(json.dumps(result, indent=2))
        
        print("\n✨ You can now login at:")
        print(f"   URL: {SERVER_URL}/login")
        print(f"   Email: {admin_data['email']}")
        print(f"   Password: {admin_data['password']}")
        sys.exit(0)
    else:
        print(f"❌ Error: {response.status_code}")
        print(f"   Response: {response.text}")
        sys.exit(1)
        
except requests.exceptions.ConnectionError as e:
    print(f"❌ Connection Error: Server not running at {SERVER_URL}")
    print(f"   Make sure: npm run dev is running")
    sys.exit(1)
except Exception as e:
    print(f"❌ Error: {str(e)}")
    sys.exit(1)
