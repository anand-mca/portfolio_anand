# ⚠️ NODE.JS NOT INSTALLED

## 🚨 Action Required

Your system doesn't have Node.js installed, which is required to run your portfolio.

---

## 📥 INSTALL NODE.JS (5 Minutes)

### **Step 1: Download Node.js**

Go to: **https://nodejs.org/**

**Download the LTS version** (Long Term Support)
- Click the big green button that says "LTS"
- Choose Windows Installer (.msi)
- Recommended: Version 20.x or higher

### **Step 2: Run the Installer**

1. Open the downloaded file (node-vXX.XX.X-x64.msi)
2. Click "Next" through the installation wizard
3. **Important**: Check the box that says:
   - "Automatically install the necessary tools"
4. Complete the installation
5. **Restart your computer** (important!)

### **Step 3: Verify Installation**

After restarting, open PowerShell and type:

```powershell
node --version
```

You should see something like: `v20.x.x`

Then check npm:

```powershell
npm --version
```

You should see something like: `10.x.x`

---

## ✅ AFTER NODE.JS IS INSTALLED

Come back to this folder and run:

```powershell
# 1. Install dependencies
npm install

# 2. Start your portfolio
npm run dev

# 3. Open browser
# http://localhost:3000
```

---

## 🎯 ALTERNATIVE: Use Node.js Installer

If you prefer a faster method:

### **Option A: Chocolatey (Package Manager)**

1. Open PowerShell as Administrator
2. Install Chocolatey (if not installed):
```powershell
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
```
3. Install Node.js:
```powershell
choco install nodejs-lts -y
```
4. Restart PowerShell

### **Option B: Winget (Built-in)**

Open PowerShell and run:
```powershell
winget install OpenJS.NodeJS.LTS
```

---

## 📋 CHECKLIST

After installing Node.js:

- [ ] Download Node.js from nodejs.org
- [ ] Run the installer
- [ ] Restart your computer
- [ ] Open PowerShell
- [ ] Type: `node --version` (should show version)
- [ ] Type: `npm --version` (should show version)
- [ ] Navigate to this folder: `cd "C:\Users\anand\OneDrive\Desktop\demo"`
- [ ] Run: `npm install`
- [ ] Run: `npm run dev`
- [ ] Open: http://localhost:3000

---

## ❓ WHY DO I NEED NODE.JS?

Node.js is required to:
- Run JavaScript on your computer (not just in browsers)
- Use npm (Node Package Manager) to install packages
- Run the Next.js development server
- Build your portfolio for production
- Use modern web development tools

Think of it like installing Python to run Python programs!

---

## 🆘 TROUBLESHOOTING

### **Issue: "node is not recognized" after installation**

**Solution:**
1. Restart your computer (very important!)
2. Open a NEW PowerShell window
3. Try again

### **Issue: Still not working after restart**

**Solution:**
Check your PATH environment variable:
1. Press Windows + R
2. Type: `sysdm.cpl` and press Enter
3. Click "Environment Variables"
4. Look for "Path" in System Variables
5. Ensure this path exists:
   - `C:\Program Files\nodejs\`

---

## ⏱️ HOW LONG WILL THIS TAKE?

- Download Node.js: 1-2 minutes
- Install Node.js: 2-3 minutes
- Restart computer: 1-2 minutes
- Install portfolio dependencies: 1-2 minutes
- **Total: ~10 minutes**

---

## 🎯 QUICK SUMMARY

**What you need to do:**
1. Install Node.js from https://nodejs.org/
2. Restart your computer
3. Come back and run: `npm install`
4. Then run: `npm run dev`
5. Open: http://localhost:3000

---

## 📧 NEED HELP?

If you get stuck:
1. Take a screenshot of any error
2. Google the error message
3. Check Node.js documentation
4. Email: anandvijayan124@gmail.com

---

## 🎉 AFTER INSTALLATION

Once Node.js is installed, your portfolio will:
- Run locally on your computer
- Auto-reload when you make changes
- Be ready to deploy to the internet
- Look amazing! ✨

---

**Don't worry - this is a one-time setup!**

Once Node.js is installed, you're all set! 🚀

---

**Next step**: Download Node.js from https://nodejs.org/ and install it!
