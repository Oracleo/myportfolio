# 🚀 Quick Start Guide

## Step 1: Start Development Server

```bash
cd myportfolio
npm run dev
```

Open http://localhost:3000 in your browser

## Step 2: Customize Your Portfolio

### Update Your Name & Info
- Open `components/Header.tsx` - Update your name
- Open `components/Hero.tsx` - Update tagline
- Open `components/About.tsx` - Update bio

### Add Your Projects
1. Edit `data/projects.ts`
2. Add your projects with descriptions, tech stack, links
3. Add project images to `public/images/` folder

### Update Contact Info
- Open `components/Contact.tsx`
- Update email, GitHub, LinkedIn URLs

### Customize Colors
- Edit `tailwind.config.ts`
- Change green/cyan colors to your preference

## Step 3: Test Locally

```bash
npm run dev
```

Visit http://localhost:3000 and verify everything looks good!

## Step 4: Push to GitHub

```bash
# Stage all files
git add .

# Create first commit
git commit -m "Initial portfolio setup - Cybersecurity themed portfolio website"

# Add GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/myportfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 5: Deploy to Vercel

### Option A: Via Vercel Website
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Select your `myportfolio` repository
5. Click "Import"
6. Your site is live! 🎉

### Option B: Via Vercel CLI
```bash
npm i -g vercel
vercel
vercel --prod
```

## Step 6: Set Up Custom Domain (Optional)

In Vercel dashboard:
1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS instructions

## 📝 Key Files to Customize

| File | Purpose |
|------|---------|
| `components/Hero.tsx` | Main hero section |
| `components/About.tsx` | About section |
| `data/projects.ts` | Your projects |
| `data/skills.ts` | Your skills |
| `components/Contact.tsx` | Contact info |
| `app/globals.css` | Global styles |
| `tailwind.config.ts` | Colors & theme |

## 🎨 Tips & Tricks

- **Change Colors**: Update Tailwind colors in `tailwind.config.ts`
- **Add Animations**: Edit CSS animations in `app/globals.css`
- **Project Images**: Place in `public/images/` folder
- **Update Links**: GitHub, LinkedIn, Email in components
- **Smooth Scrolling**: Already enabled! Click nav links to scroll

## ⚡ Performance Tips

- Images are automatically optimized
- Use WebP format for images
- Keep images under 500KB
- Limit animations on mobile

## 🔐 Important

- Never commit secrets or API keys
- Add `.env.local` to `.gitignore` for local env vars
- Review security settings on Vercel
- Keep dependencies updated: `npm update`

## 🆘 Troubleshooting

### Port 3000 already in use?
```bash
npm run dev -- -p 3001
```

### Build errors?
```bash
rm -r node_modules .next
npm install
npm run build
```

### Carousel not working?
Check Swiper imports in `components/Projects.tsx`

## 📚 Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vercel Docs](https://vercel.com/docs)
- [Swiper Docs](https://swiperjs.com/react)
- [Lucide Icons](https://lucide.dev)

## ✅ Checklist Before Going Live

- [ ] Updated all personal information
- [ ] Added all project images
- [ ] Updated GitHub/LinkedIn links
- [ ] Tested locally with `npm run dev`
- [ ] Checked mobile responsiveness
- [ ] Pushed to GitHub
- [ ] Deployed to Vercel
- [ ] Domain configured (if custom domain)

---

**Next Step**: Start the dev server and begin customizing!

```bash
npm run dev
```

Happy coding! 🚀
