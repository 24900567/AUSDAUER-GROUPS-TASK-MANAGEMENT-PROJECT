# Wait for server to be ready
Write-Host "⏳ Waiting for server to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Create admin account
Write-Host "`n📝 Creating admin account..." -ForegroundColor Cyan

$adminData = @{
    email = "admin@ausdauer.com"
    password = "Admin@123456"
    fullName = "Super Admin"
    adminSecret = "admin-super-secret-2025"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod `
        -Uri "http://localhost:3000/api/auth/admin-register" `
        -Method Post `
        -ContentType "application/json" `
        -Body $adminData `
        -TimeoutSec 30

    Write-Host "✅ Admin account created!" -ForegroundColor Green
    Write-Host "   Email: admin@ausdauer.com" -ForegroundColor White
    Write-Host "   Password: Admin@123456" -ForegroundColor White
    Write-Host ""
    Write-Host "📋 Response:" -ForegroundColor Cyan
    $response | ConvertTo-Json | Write-Host
} catch {
    Write-Host "❌ Error creating admin:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Yellow
}

Write-Host "`n✨ Done! You can now login at http://localhost:3000/login" -ForegroundColor Green
