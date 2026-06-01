# 🛡️ Niladri Biswas - Cybersecurity Portfolio Website

A modern, interactive, and fully responsive cybersecurity portfolio website built with Next.js, React, Tailwind CSS, and TypeScript. Featuring a hacker aesthetic with smooth animations, project carousel, and ready for Vercel deployment with GitHub integration.

A modern, interactive, and fully responsive cybersecurity portfolio website built with Next.js, React, Tailwind CSS, and TypeScript. Featuring a hacker aesthetic with smooth animations, project carousel, and ready for Vercel deployment with GitHub integration.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## ✨ Features

- 🎨 **Modern Design**: Dark theme with neon green/cyan cybersecurity aesthetic
- ⚡ **Interactive Elements**: Smooth animations, typing effects, hover interactions
- 📱 **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- 🎠 **Project Carousel**: Swiper-based carousel with navigation controls
- 🔍 **SEO Optimized**: Meta tags, semantic HTML, and structured data
- ⚙️ **Modern Stack**: Next.js 16, React 19, TypeScript, Tailwind CSS v4
- 🚀 **Production Ready**: Optimized for performance and deployment on Vercel
- 🔗 **GitHub Integration**: Auto-deploy with every push to GitHub
- 📊 **Analytics Ready**: Vercel analytics configured

## 🚀 Quick Start

### Prerequisites
- Node.js v18+ (Latest LTS recommended)
- npm or yarn installed

### Installation & Running

```bash
# Navigate to project
cd myportfolio

# Install dependencies (already done)
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will auto-reload as you edit files.

## 📝 Customization

### 1. Update Personal Information

**Hero Section** (`components/Hero.tsx`):
- Update your name and tagline
- Customize the typing animation text

**About Section** (`components/About.tsx`):
- Update your bio and background
- Modify education and expertise areas

### 2. Add Your Projects

**Edit** `data/projects.ts`:
```tsx
{
  id: 1,
  title: "Project Name",
  description: "Project description",
  image: "/images/project1.png",
  technologies: ["React", "Node.js"],
  github: "https://github.com/your-repo",
  live: "https://project-link.com",
  featured: true,
}
```

**Add Images**: Place project images in `public/images/` folder

### 3. Update Contact Info

**Edit** `components/Contact.tsx`:
- Email address
- GitHub profile URL
- LinkedIn profile URL

### 4. Customize Colors & Theme

**Edit** `tailwind.config.ts`:
```tsx
colors: {
  'neon-green': '#22c55e',    // Main accent
  'neon-cyan': '#06b6d4',     // Secondary accent
}
```

### 5. Update Skills

**Edit** `data/skills.ts` to add your skills in categories

## 🏗️ Project Structure

```
myportfolio/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main page
│   ├── globals.css        # Global styles
│   ├── error.tsx          # Error boundary
│   └── not-found.tsx      # 404 page
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Hero section
│   ├── About.tsx          # About section
│   ├── Projects.tsx       # Projects carousel
│   ├── Skills.tsx         # Skills section
│   ├── Contact.tsx        # Contact section
│   └── Footer.tsx         # Footer
├── data/                  # Static data
│   ├── projects.ts        # Projects data
│   └── skills.ts          # Skills data
├── public/                # Static assets
│   └── images/            # Project images
├── tailwind.config.ts     # Tailwind configuration
├── next.config.ts         # Next.js configuration
└── package.json           # Dependencies
```

## 📚 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Quick start guide
- **[SETUP.md](./SETUP.md)** - Detailed setup instructions
- **[DEPLOY.md](./DEPLOY.md)** - Deployment guide (GitHub & Vercel)
- **[PORTFOLIO_SUMMARY.md](./PORTFOLIO_SUMMARY.md)** - Complete setup summary

## 🔨 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🌐 Deployment

### Deploy to Vercel

1. Push code to GitHub:
```bash
git add .
git commit -m "Initial portfolio setup"
git remote add origin https://github.com/YOUR_USERNAME/myportfolio.git
git push -u origin main
```

2. Connect to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Click "Import" and deploy!

3. Every push to GitHub automatically deploys! 🚀

### Custom Domain

After deployment, add a custom domain:
1. Go to Vercel project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS instructions

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance

- **Optimized Images**: Auto-optimized by Next.js
- **Code Splitting**: Automatic route-based code splitting
- **Lazy Loading**: Components load on demand
- **Minified**: CSS and JS automatically minified
- **Fast Builds**: Turbopack for instant builds
- **SEO Ready**: Meta tags and semantic HTML

## 🔐 Security

- No sensitive data exposed
- HTTPS enabled on Vercel
- Secure headers configured
- Regular dependency updates
- Protected from common vulnerabilities

## 🐛 Troubleshooting

### Dev server won't start?
```bash
rm -r node_modules .next
npm install
npm run dev
```

### Port 3000 already in use?
```bash
npm run dev -- -p 3001
```

### Build fails?
```bash
npm run build -- --debug
```

For more help, check [SETUP.md](./SETUP.md)

## 📦 Dependencies

- **next**: 16.2.6 - React framework
- **react**: 19.2.4 - UI library
- **react-dom**: 19.2.4 - React DOM
- **tailwindcss**: 4 - CSS framework
- **swiper**: 12.2.0 - Carousel library
- **lucide-react**: 1.17.0 - Icon library
- **typescript**: 5 - Type safety

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🎯 Roadmap

- [x] Design and layout
- [x] All components built
- [x] Responsive design
- [x] Project carousel
- [x] GitHub integration setup
- [x] Documentation
- [ ] Custom domain setup (your step)
- [ ] Deploy to Vercel (your step)
- [ ] Add more projects (your step)

## 💡 Tips

1. **Keep it updated**: Add new projects regularly
2. **Mobile first**: Always test on mobile
3. **Performance matters**: Monitor Lighthouse scores
4. **Get feedback**: Share with mentors and peers
5. **SEO**: Update metadata for search visibility

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Carousel by [Swiper](https://swiperjs.com)
- Icons from [Lucide React](https://lucide.dev)
- Hosted on [Vercel](https://vercel.com)

## 📞 Support

For questions or issues:
1. Check the documentation files
2. Review code comments
3. Check [Next.js Docs](https://nextjs.org/docs)
4. Visit [Tailwind Docs](https://tailwindcss.com/docs)

## 🚀 Next Steps

1. ✅ Portfolio created and running
2. 🎯 Customize your information (do this next!)
3. 🎯 Add project images
4. 🎯 Push to GitHub
5. 🎯 Deploy to Vercel
6. 🎯 Share your portfolio!

---

**Happy coding! Build something amazing! 🛡️**

For detailed guides, see:
- [Quick Start](./QUICKSTART.md)
- [Setup Instructions](./SETUP.md)
- [Deployment Guide](./DEPLOY.md)
