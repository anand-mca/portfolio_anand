# 🚀 Anand Vijayan - Portfolio Website

A stunning, modern portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Features beautiful animations, responsive design, and a clean, professional layout.

## ✨ Features

- 🎨 **Beautiful Design**: Inspired by modern UI trends with gradient effects and smooth animations
- 🌓 **Dark Mode Support**: Seamless dark/light mode theming
- 📱 **Fully Responsive**: Looks great on all devices
- ⚡ **Performance Optimized**: Built with Next.js 15 for optimal performance
- 🎭 **Smooth Animations**: Powered by Framer Motion
- 🎯 **SEO Friendly**: Optimized meta tags and semantic HTML

## 📋 Sections

1. **Hero Section** - Eye-catching introduction with animated gradients
2. **Education Timeline** - Interactive timeline showcasing academic journey
3. **Skills & Expertise** - Categorized skills display with hover effects
4. **Featured Projects** - Detailed project showcase with tech stack
5. **Contact** - Multiple ways to get in touch

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion (motion)
- **Icons**: Lucide React
- **Deployment**: Ready for Vercel/Netlify

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install Dependencies**

```bash
npm install
```

2. **Run Development Server**

```bash
npm run dev
```

3. **Open Browser**

Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
demo/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main home page
│   └── globals.css         # Global styles
├── components/
│   ├── ui/
│   │   ├── timeline.tsx    # Reusable timeline component
│   │   └── card.tsx        # Card components
│   ├── Hero.tsx            # Hero section
│   ├── Education.tsx       # Education timeline
│   ├── Skills.tsx          # Skills showcase
│   ├── Projects.tsx        # Projects gallery
│   └── Contact.tsx         # Contact section
├── lib/
│   └── utils.ts            # Utility functions
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## 🎨 Customization

### Personal Information

Update your personal information in the following components:

- `components/Hero.tsx` - Name, title, bio, contact info
- `components/Education.tsx` - Education history
- `components/Skills.tsx` - Skills and expertise
- `components/Projects.tsx` - Projects and certifications
- `components/Contact.tsx` - Contact details and location

### Colors & Theme

Modify `tailwind.config.ts` to change color schemes and animations.

### Animations

Adjust animation timings and effects in individual component files using Framer Motion's `motion` API.

## 📦 Dependencies

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "next": "^15.0.0",
  "motion": "^10.18.0",
  "lucide-react": "^0.454.0",
  "clsx": "^2.1.1",
  "tailwind-merge": "^2.5.4",
  "typescript": "^5.6.3",
  "tailwindcss": "^3.4.14"
}
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and deploy

### Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `.next` folder to Netlify
3. Configure build command: `npm run build`
4. Set publish directory: `.next`

## 📝 License

This project is open source and available for personal use.

## 👤 Contact

**Anand Vijayan**

- Email: anandvijayan124@gmail.com
- Phone: +91 9037914954
- GitHub: [@anand-mca](https://github.com/anand-mca)
- LinkedIn: [Anand Vijayan](https://www.linkedin.com/in/anand-vijayan-508627271/)

## 🙏 Acknowledgments

- Design inspiration from [Aceternity UI](https://ui.aceternity.com/)
- Icons by [Lucide](https://lucide.dev/)
- Animations by [Framer Motion](https://www.framer.com/motion/)

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
