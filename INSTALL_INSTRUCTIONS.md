# ⚡ ONE-CLICK NODE.JS INSTALLATION

## 🎯 EASIEST METHOD - FOLLOW THESE STEPS:

### **Option 1: Automated Script (Recommended)**

I've created an automatic installer for you!

**Steps:**
1. **Find the file**: `install-nodejs.ps1` (in this folder)
2. **Right-click** on it
3. **Select**: "Run with PowerShell"
4. **If prompted**, click "Yes" to allow administrator access
5. **Wait** for installation to complete
6. **Restart** your computer

**That's it!** Node.js will be installed automatically.

---

### **Option 2: Manual Download (5 minutes)**

If the script doesn't work:

1. **Click this link**: https://nodejs.org/
   
2. **Download**: Click the big green "LTS" button
   - It will download a file like: `node-v20.x.x-x64.msi`

3. **Install**: 
   - Double-click the downloaded file
   - Click "Next" → "Next" → "Install"
   - Check "Automatically install necessary tools"
   - Click "Finish"

4. **Restart** your computer (very important!)

---

### **Option 3: Using Winget (Windows 11)**

If you have Windows 11, open PowerShell **as Administrator** and run:

```powershell
winget install OpenJS.NodeJS.LTS
```

Then restart your computer.

---

## ✅ AFTER INSTALLATION

**Once Node.js is installed and you've restarted:**

1. Open PowerShell in this folder
2. Run these commands:

```powershell
npm install
npm run dev
```

3. Open your browser to: **http://localhost:3000**

Your portfolio will be live! 🎉

---

## ⚠️ IMPORTANT NOTES

- **Must restart** your computer after installing Node.js
- **Open a NEW PowerShell** window after restart
- The installation takes about **5-10 minutes** total
- This is a **one-time setup** - you won't need to do this again!

---

## 🆘 TROUBLESHOOTING

### **Script won't run?**

If you get a security warning:

1. Right-click the script file
2. Select "Properties"
3. Check "Unblock" at the bottom
4. Click "OK"
5. Try running again

**OR**

Open PowerShell as Administrator and run:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Then run the script.

---

### **Still having issues?**

**Manual installation is foolproof:**
1. Go to https://nodejs.org/
2. Click the green LTS button
3. Run the downloaded installer
4. Restart computer
5. Done!

---

## 📋 QUICK CHECKLIST

- [ ] Run `install-nodejs.ps1` OR download from nodejs.org
- [ ] Install Node.js
- [ ] Restart computer
- [ ] Open PowerShell in demo folder
- [ ] Run: `npm install`
- [ ] Run: `npm run dev`
- [ ] Open: http://localhost:3000
- [ ] Enjoy your portfolio! 🎉

---

## 🎯 WHAT HAPPENS NEXT?

**After Node.js is installed:**

The automated script will:
- ✅ Install Node.js and npm
- ✅ Set up environment variables
- ✅ Make npm available in PowerShell

**Then you can:**
- ✅ Install your portfolio dependencies
- ✅ Run the development server
- ✅ See your beautiful portfolio live!

---

## ⏱️ TIME BREAKDOWN

- Download Node.js: **1-2 minutes**
- Install Node.js: **2-3 minutes**
- Restart computer: **1-2 minutes**
- Run `npm install`: **1-2 minutes**
- Start portfolio: **10 seconds**

**Total: ~10 minutes from start to finish!**

---

## 🚀 RECOMMENDED APPROACH

**Easiest (for you):**

1. **Right-click** → `install-nodejs.ps1`
2. **Click** → "Run with PowerShell"
3. **Wait** for "Installation complete"
4. **Restart** computer
5. **Run**: `npm install` then `npm run dev`
6. **Done!** 🎉

---

## 📞 STILL STUCK?

If the automated script doesn't work:
- Manual download from https://nodejs.org/ **always works**
- It's super simple - just click, install, restart
- Takes 5 minutes max

---

**The hard part (building the portfolio) is done!**
**Node.js installation is the last step!** 

**You're almost there!** 🎊

---

**TRY THIS NOW:**
1. Right-click `install-nodejs.ps1`
2. Select "Run with PowerShell"
3. Wait for installation
4. Restart computer

**Or go to**: https://nodejs.org/ and download manually

**Your amazing portfolio is waiting!** ✨
