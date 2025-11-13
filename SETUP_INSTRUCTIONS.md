# 🎯 COMPLETE SETUP INSTRUCTIONS
## Anand Vijayan's Portfolio Website

This guide will help you set up and run your beautiful portfolio website.

---

## 📋 PREREQUISITES

Before you begin, make sure you have:

1. **Node.js** (version 18 or higher)
   - Download from: https://nodejs.org/
   - Choose the LTS (Long Term Support) version
   - Verify installation: Open PowerShell and run `node --version`

2. **A Code Editor** (recommended: Visual Studio Code)
   - Download from: https://code.visualstudio.com/

---

## 🚀 QUICK START (3 STEPS)

### Step 1: Install Dependencies

Open PowerShell in this folder and run:

```powershell
npm install
```

This will install all required packages (React, Next.js, Tailwind CSS, etc.)

### Step 2: Start Development Server

```powershell
npm run dev
```

### Step 3: Open in Browser

Navigate to: **http://localhost:3000**

🎉 Your portfolio is now running!

---

## 🛠️ ALTERNATIVE: Using Setup Script

You can also use the automated setup script:

```powershell
.\setup.ps1
```

If you get a security error, run this first:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Then run the setup script again.

---

## 📁 PROJECT STRUCTURE

Your portfolio includes:

✅ **Hero Section** - Stunning introduction with your name and contact info
✅ **Education Timeline** - Your academic journey with animations
✅ **Skills Section** - All your technical and soft skills
✅ **Projects Showcase** - Your blockchain certificate project
✅ **Contact Section** - Multiple ways to reach you
✅ **Responsive Design** - Works on mobile, tablet, and desktop
✅ **Dark Mode** - Automatic dark/light theme support

---

## 🎨 CUSTOMIZATION

### Want to Update Your Information?

All your personal information is extracted from your CV and placed in these files:

1. **Hero Section**: `components/Hero.tsx`
   - Your name, title, bio, email, phone, location

2. **Education**: `components/Education.tsx`
   - MCA, BSc, HSE details

3. **Skills**: `components/Skills.tsx`
   - Programming languages, tools, soft skills

4. **Projects**: `components/Projects.tsx`
   - Your blockchain certificate project

5. **Contact**: `components/Contact.tsx`
   - Contact details and social links

Simply open these files in VS Code and edit the content!

---

## 🌐 DEPLOYING YOUR PORTFOLIO

### Option 1: Deploy to Vercel (FREE & EASY)

1. Create an account at https://vercel.com
2. Install Vercel CLI:
   ```powershell
   npm install -g vercel
   ```
3. Deploy:
   ```powershell
   vercel
   ```
4. Follow the prompts - your site will be live in minutes!

### Option 2: Deploy to Netlify (FREE)

1. Build your project:
   ```powershell
   npm run build
   ```
2. Create an account at https://netlify.com
3. Drag and drop the `.next` folder to Netlify
4. Your site is live!

---

## 📝 AVAILABLE COMMANDS

```powershell
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Check code quality
```

---

## 🎯 FEATURES INCLUDED

✨ **Modern Design**
- Gradient backgrounds
- Smooth animations
- Glass morphism effects
- Responsive layout

🚀 **Performance**
- Next.js 15 optimization
- Fast page loads
- SEO friendly

🎨 **Animations**
- Framer Motion effects
- Scroll animations
- Hover effects
- Page transitions

📱 **Responsive**
- Mobile-first design
- Tablet optimized
- Desktop enhanced

---

## ❓ TROUBLESHOOTING

### Issue: "npm install" fails
**Solution**: 
1. Delete `node_modules` folder (if exists)
2. Delete `package-lock.json` (if exists)
3. Run `npm install` again

### Issue: Port 3000 is already in use
**Solution**: 
Either stop the other application using port 3000, or run:
```powershell
npm run dev -- -p 3001
```
Then open http://localhost:3001

### Issue: Dark mode not working
**Solution**: 
The theme is automatic based on your system preferences. You can toggle it in your OS settings.

---

## 📧 SUPPORT

If you need help:

1. Check the README.md file
2. Review the code comments in each component
3. Email: anandvijayan124@gmail.com

---

## 🎉 WHAT'S INCLUDED

Your portfolio includes:

✅ All components created and configured
✅ Your CV information extracted and integrated
✅ Responsive design for all devices
✅ Dark/Light mode support
✅ SEO optimization
✅ Beautiful animations
✅ Contact form ready
✅ Social media links
✅ Production-ready code

---

## 🚀 NEXT STEPS

1. **Run the portfolio locally** (`npm install` then `npm run dev`)
2. **Review and customize** content in components
3. **Add more projects** if you have them
4. **Deploy to Vercel** for free hosting
5. **Share your portfolio** with potential employers!

---

## 📸 PREVIEW

Your portfolio includes these sections in order:

1. **Hero** - Gradient background with your name
2. **Education** - Timeline showing MCA and BSc
3. **Skills** - Categorized skill cards
4. **Projects** - Blockchain certificate project
5. **Contact** - Get in touch section

---

**Built with ❤️ for Anand Vijayan**

Portfolio created with:
- Next.js 15
- TypeScript
- Tailwind CSS
- Framer Motion
- React 18

Ready to impress recruiters! 🚀
