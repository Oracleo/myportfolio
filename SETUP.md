# 🛡️ Niladri Biswas - Cybersecurity Portfolio

A modern, interactive single-page portfolio website showcasing cybersecurity projects, skills, and expertise. Built with Next.js, Tailwind CSS, and deployed on Vercel.

## ✨ Features

- **🎨 Modern Design**: Dark theme with neon green/cyan accents inspired by cybersecurity aesthetic
- **⚡ Interactive**: Smooth animations, hover effects, and terminal-like animations
- **📱 Responsive**: Mobile-first design that works on all devices
- **🎠 Project Carousel**: Swiper-based carousel to showcase projects with left/right navigation
- **🔍 SEO Optimized**: Meta tags and semantic HTML for better search visibility
- **⚙️ Modern Stack**: Built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4
- **🚀 Production Ready**: Fully optimized for performance and deployment on Vercel

## 🏗️ Project Structure

```
myportfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page with all sections
│   ├── globals.css         # Global styles and animations
│   ├── error.tsx           # Error boundary component
│   └── not-found.tsx       # 404 page
├── components/
│   ├── Header.tsx          # Sticky navigation header
│   ├── Hero.tsx            # Hero section with typing animation
│   ├── About.tsx           # About section with info cards
│   ├── Projects.tsx        # Project carousel
│   ├── Skills.tsx          # Skills grid and proficiency chart
│   ├── Contact.tsx         # Contact form and social links
│   └── Footer.tsx          # Footer with links and copyright
├── data/
│   ├── projects.ts         # Project data and interfaces
│   └── skills.ts           # Skills data and interfaces
├── public/
│   └── images/             # Project images placeholder
├── tailwind.config.ts      # Tailwind CSS configuration
├── next.config.ts          # Next.js configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites
- Node.js v18+ (Latest LTS recommended)
- npm or yarn

### Installation

1. **Navigate to project directory**:
```bash
cd myportfolio
```

2. **Install dependencies** (already done):
```bash
npm install
```

3. **Start development server**:
```bash
npm run dev
```

4. **Open in browser**:
   - Local: http://localhost:3000
   - Network: http://192.168.56.1:3000

## 📝 Customization Guide

### Update Personal Information

**1. Update About Section** (`app/page.tsx`):
Replace placeholder text in the About component with your actual bio.

**2. Update Contact Information** (`components/Contact.tsx`):
```tsx
// Update your email
<a href="mailto:YOUR_EMAIL@example.com">

// Update GitHub URL
href="https://github.com/YOUR_USERNAME"

// Update LinkedIn URL
href="https://linkedin.com/in/YOUR_PROFILE"
```

**3. Add Your Projects** (`data/projects.ts`):
```tsx
{
  id: 1,
  title: "Your Project Title",
  description: "Project description",
  image: "/images/project1.png",
  technologies: ["React", "Node.js", "MongoDB"],
  github: "https://github.com/username/project",
  live: "https://project-link.com",
  featured: true,
}
```

### Add Project Images

1. Place images in `public/images/` folder
2. Use naming convention: `project1.png`, `project2.png`, etc.
3. Recommended size: 1200x800px (16:9 ratio)
4. Supported formats: PNG, JPG, WebP

### Customize Colors

Edit `tailwind.config.ts`:
```tsx
extend: {
  colors: {
    'neon-green': '#22c55e',  // Main green
    'neon-cyan': '#06b6d4',   // Accent cyan
  },
}
```

### Update Metadata

`app/layout.tsx`:
```tsx
export const metadata: Metadata = {
  title: "Your Name | Cybersecurity Professional",
  description: "Your professional description",
  keywords: "cybersecurity, security analyst, ...",
};
```

## 🔨 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 🌐 Deployment to Vercel

### Option 1: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set up production deployment
vercel --prod
```

### Option 2: GitHub Integration

1. Push code to GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Click "Import"
6. Vercel automatically deploys on every push!

### Environment Variables (if needed)

Create `.env.local`:
```
# Add any environment variables here
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 🔗 Connect with GitHub

### Initial Setup

1. **Initialize Git**:
```bash
git init
git add .
git commit -m "Initial portfolio setup"
```

2. **Create GitHub Repository**:
   - Go to [github.com/new](https://github.com/new)
   - Create repository named `myportfolio`
   - Copy the remote URL

3. **Add Remote and Push**:
```bash
git remote add origin https://github.com/YOUR_USERNAME/myportfolio.git
git branch -M main
git push -u origin main
```

### Making Updates

Every change syncs automatically:
```bash
git add .
git commit -m "Update: describe your changes"
git push
```

Vercel automatically rebuilds and deploys when you push to GitHub!

## 📊 Performance Optimization

- ✅ Image optimization with Next.js Image component
- ✅ Code splitting and lazy loading
- ✅ Minified CSS and JavaScript
- ✅ SEO optimized with metadata
- ✅ Fast page loads with Turbopack

## 🛡️ Security Best Practices

- ✅ No sensitive data exposed
- ✅ HTTPS enforced on Vercel
- ✅ Content Security Policy headers
- ✅ Regular security audits
- ✅ Dependabot for dependency updates

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### Dev server not starting?
```bash
rm -r node_modules .next
npm install
npm run dev
```

### Build fails?
```bash
npm run build -- --debug
```

### Swiper carousel not working?
Ensure Swiper CSS imports are present in `components/Projects.tsx`

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Swiper Documentation](https://swiperjs.com)
- [Lucide Icons](https://lucide.dev)
- [Vercel Deployment](https://vercel.com/docs)

## 📄 License

This project is open source and available under the MIT License.

## 🎯 Next Steps

1. ✅ Update personal information
2. ✅ Add project images to `public/images/`
3. ✅ Customize colors and theme in `tailwind.config.ts`
4. ✅ Test locally with `npm run dev`
5. ✅ Initialize GitHub repository
6. ✅ Deploy to Vercel
7. ✅ Setup custom domain (optional)

---

**Made with 💚 for cybersecurity professionals**

For questions or support, reach out via the contact form or email!
