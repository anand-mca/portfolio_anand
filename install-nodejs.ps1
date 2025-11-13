# Node.js Automatic Installer for Windows
# Run this script as Administrator

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   NODE.JS AUTOMATIC INSTALLER" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if running as Administrator
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "⚠️  This script needs Administrator privileges!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please:" -ForegroundColor White
    Write-Host "1. Right-click on this file (install-nodejs.ps1)" -ForegroundColor White
    Write-Host "2. Select 'Run with PowerShell as Administrator'" -ForegroundColor White
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit
}

Write-Host "Checking for package manager..." -ForegroundColor Yellow

# Try Winget first (built into Windows 11)
try {
    $wingetVersion = winget --version
    Write-Host "✓ Winget found: $wingetVersion" -ForegroundColor Green
    Write-Host ""
    Write-Host "Installing Node.js LTS via Winget..." -ForegroundColor Cyan
    winget install OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✓ Node.js installed successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "⚠️  IMPORTANT: Please restart your computer now!" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "After restart:" -ForegroundColor Cyan
        Write-Host "1. Open PowerShell" -ForegroundColor White
        Write-Host "2. Navigate to: C:\Users\anand\OneDrive\Desktop\demo" -ForegroundColor White
        Write-Host "3. Run: npm install" -ForegroundColor White
        Write-Host "4. Run: npm run dev" -ForegroundColor White
        Write-Host "5. Open: http://localhost:3000" -ForegroundColor White
        Write-Host ""
        Read-Host "Press Enter to exit"
        exit
    }
} catch {
    Write-Host "! Winget not available" -ForegroundColor Yellow
}

# Try Chocolatey
Write-Host "Checking for Chocolatey..." -ForegroundColor Yellow
try {
    $chocoVersion = choco --version
    Write-Host "✓ Chocolatey found: $chocoVersion" -ForegroundColor Green
    Write-Host ""
    Write-Host "Installing Node.js LTS via Chocolatey..." -ForegroundColor Cyan
    choco install nodejs-lts -y
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✓ Node.js installed successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "⚠️  IMPORTANT: Please restart your computer now!" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "After restart:" -ForegroundColor Cyan
        Write-Host "1. Open PowerShell" -ForegroundColor White
        Write-Host "2. Navigate to: C:\Users\anand\OneDrive\Desktop\demo" -ForegroundColor White
        Write-Host "3. Run: npm install" -ForegroundColor White
        Write-Host "4. Run: npm run dev" -ForegroundColor White
        Write-Host "5. Open: http://localhost:3000" -ForegroundColor White
        Write-Host ""
        Read-Host "Press Enter to exit"
        exit
    }
} catch {
    Write-Host "! Chocolatey not available" -ForegroundColor Yellow
}

# If no package manager available, download manually
Write-Host ""
Write-Host "No package manager found. Downloading Node.js directly..." -ForegroundColor Cyan
Write-Host ""

$downloadUrl = "https://nodejs.org/dist/v20.10.0/node-v20.10.0-x64.msi"
$installerPath = "$env:TEMP\nodejs-installer.msi"

try {
    Write-Host "Downloading Node.js LTS..." -ForegroundColor Yellow
    Invoke-WebRequest -Uri $downloadUrl -OutFile $installerPath
    
    Write-Host "✓ Download complete!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Starting installer..." -ForegroundColor Yellow
    
    # Run the MSI installer
    Start-Process msiexec.exe -ArgumentList "/i `"$installerPath`" /qn /norestart" -Wait
    
    Write-Host ""
    Write-Host "✓ Node.js installed successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "⚠️  IMPORTANT: Please restart your computer now!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "After restart:" -ForegroundColor Cyan
    Write-Host "1. Open PowerShell" -ForegroundColor White
    Write-Host "2. Navigate to: C:\Users\anand\OneDrive\Desktop\demo" -ForegroundColor White
    Write-Host "3. Run: npm install" -ForegroundColor White
    Write-Host "4. Run: npm run dev" -ForegroundColor White
    Write-Host "5. Open: http://localhost:3000" -ForegroundColor White
    Write-Host ""
    
    # Clean up
    Remove-Item $installerPath -Force -ErrorAction SilentlyContinue
    
} catch {
    Write-Host ""
    Write-Host "✗ Automatic installation failed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install manually:" -ForegroundColor Yellow
    Write-Host "1. Go to: https://nodejs.org/" -ForegroundColor White
    Write-Host "2. Download the LTS version" -ForegroundColor White
    Write-Host "3. Run the installer" -ForegroundColor White
    Write-Host "4. Restart your computer" -ForegroundColor White
    Write-Host ""
    Write-Host "Error details: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Read-Host "Press Enter to exit"
