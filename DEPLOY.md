# 🚀 Deployment Guide - GitHub & Vercel

## Prerequisites

Before deploying, make sure you have:
- ✅ GitHub account (create at [github.com](https://github.com))
- ✅ Vercel account (create at [vercel.com](https://vercel.com))
- ✅ Portfolio customized locally
- ✅ All images added

---

## Step 1: Create GitHub Repository

### 1a. Create Repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `myportfolio`
3. Description: `Cybersecurity Portfolio Website`
4. Choose **Public** (so people can see it)
5. Click **Create repository**

### 1b. Get Repository URL

After creating, you'll see:
```
https://github.com/YOUR_USERNAME/myportfolio.git
```

Copy this URL for next step.

---

## Step 2: Push to GitHub

### 2a. Add Remote Repository

In PowerShell (in your project directory):

```bash
cd C:\Users\Dr_Nee\Documents\myportfolio

# Add the remote
git remote add origin https://github.com/YOUR_USERNAME/myportfolio.git

# Replace origin if already exists
git remote set-url origin https://github.com/YOUR_USERNAME/myportfolio.git
```

### 2b. Push Your Code

```bash
# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

You'll be prompted for your GitHub credentials. Use:
- **Username**: Your GitHub username
- **Password**: Your personal access token (or password)

### 2c. Verify on GitHub

1. Go to your repository on GitHub
2. Refresh the page
3. You should see all your files!

---

## Step 3: Deploy to Vercel

### Option A: Using Vercel Website (Recommended)

#### Step 1: Sign Up / Log In
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel

#### Step 2: Create Project
1. Click "Add New..." → "Project"
2. Click "Import Git Repository"
3. Find and select `myportfolio`
4. Click "Import"

#### Step 3: Configure Project
1. **Project name**: `myportfolio` (auto-filled)
2. **Framework**: Next.js (auto-detected)
3. **Environment variables**: Leave empty for now
4. Click "Deploy"

#### Step 4: Wait for Deployment
- Vercel will build and deploy automatically
- You'll see a progress bar
- Takes 2-5 minutes

#### Step 5: Your Site is Live! 🎉
1. You'll see a "Congratulations" message
2. Click the domain link
3. Your portfolio is now live!

Default domain: `myportfolio-[random].vercel.app`

---

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

---

## Step 4: Set Up Custom Domain (Optional)

### 4a. Purchase Domain

Buy a domain from:
- Namecheap
- GoDaddy
- Google Domains
- Bluehost
- Any registrar you prefer

### 4b. Add Domain to Vercel

1. Go to your Vercel project dashboard
2. Click "Settings" → "Domains"
3. Click "Add Domain"
4. Enter your domain name
5. Click "Add"

### 4c: Configure DNS

Vercel will show you DNS records to add:

1. Go to your domain registrar
2. Find DNS settings
3. Add the records Vercel provided
4. Wait 24-48 hours for DNS to propagate

---

## Step 5: Enable Git Synchronization

### How It Works

After initial deployment, Vercel automatically:
- ✅ Watches your GitHub repository
- ✅ Rebuilds on every push
- ✅ Deploys new changes automatically
- ✅ Shows deployment history

### Making Updates

```bash
# Make changes locally
# Edit files as needed

# Push to GitHub
git add .
git commit -m "Update: describe your changes"
git push

# Vercel automatically deploys!
# Check status at vercel.com/dashboard
```

### View Deployments

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click your project
3. See deployment history
4. Click any deployment to see details

---

## Step 6: Verify Your Deployment

After deployment, test:

- [ ] Homepage loads
- [ ] All sections scroll smoothly
- [ ] Project carousel works
- [ ] Links work (GitHub, LinkedIn, etc.)
- [ ] Contact form submits
- [ ] Mobile responsive
- [ ] Images load
- [ ] No console errors

### Test Mobile

Use [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)

### Test Performance

Use [Lighthouse](https://developers.google.com/web/tools/lighthouse):
1. Open your site in Chrome
2. Right-click → "Inspect"
3. Click "Lighthouse" tab
4. Click "Analyze page load"

---

## Environment Variables (If Needed)

If you need environment variables (email settings, API keys, etc.):

### Local Development

Create `.env.local` in project root:
```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Production on Vercel

1. Go to project settings
2. Click "Environment Variables"
3. Add your variables
4. Click "Save"
5. Redeploy

---

## Troubleshooting Deployment

### Build Fails on Vercel

1. Check the build logs:
   - Go to Vercel dashboard
   - Click the failed deployment
   - Scroll down to see error

2. Common fixes:
   ```bash
   # Clear local cache and rebuild
   rm -r .next node_modules
   npm install
   npm run build
   
   # Push the fix
   git add .
   git commit -m "Fix: resolve build error"
   git push
   ```

### Domain Not Working

- Wait 24-48 hours for DNS propagation
- Check DNS records in registrar settings
- Use [DNS Checker](https://dnschecker.org)

### Site Shows Old Version

1. Clear browser cache (Ctrl+Shift+Delete)
2. Force refresh (Ctrl+Shift+R)
3. Try incognito mode
4. Check Vercel deployment was successful

### Vercel Shows "404 Not Found"

- This usually happens during deployment
- Wait a few minutes and refresh
- Check "Recent Deployments" in Vercel

---

## After Deployment

### Share Your Portfolio

- [ ] Send link to friends/family
- [ ] Add to LinkedIn profile
- [ ] Share on social media
- [ ] Send to recruiters
- [ ] Update GitHub profile

### Keep It Updated

```bash
# Add new projects regularly
git add .
git commit -m "Add new project: [project name]"
git push

# Vercel auto-deploys!
```

### Monitor Performance

1. Go to Vercel dashboard
2. Click "Analytics"
3. Monitor:
   - Page load times
   - User visits
   - Top pages
   - Error rates

---

## Maintenance Checklist

### Monthly
- [ ] Update project descriptions if needed
- [ ] Check for dependency updates: `npm outdated`
- [ ] Review Vercel analytics

### Quarterly
- [ ] Update npm packages: `npm update`
- [ ] Add new projects/skills
- [ ] Check for security vulnerabilities

### Yearly
- [ ] Renew domain (if using custom domain)
- [ ] Review and update portfolio content
- [ ] Update technologies/tools section

---

## Final Checklist Before Launching

- [ ] All information is correct
- [ ] All project images are added
- [ ] All links are working
- [ ] Mobile version tested
- [ ] No console errors
- [ ] Performance is good (Lighthouse)
- [ ] SEO metadata is set
- [ ] Pushed to GitHub
- [ ] Deployed to Vercel
- [ ] Domain configured (if applicable)
- [ ] Shared with network

---

## Support & Resources

### If Deployment Fails

1. Check Vercel build logs
2. Review GitHub issues
3. Check Next.js documentation
4. Ask in Vercel support

### Useful Links

- [Vercel Docs](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [GitHub Help](https://docs.github.com)
- [DNS Propagation Checker](https://dnschecker.org)

---

## 🎉 Congratulations!

Your cybersecurity portfolio is now live for the world to see!

**Next steps:**
1. Share your portfolio link
2. Keep updating with new projects
3. Network with other cybersecurity professionals
4. Apply for internships/jobs!

---

**Good luck with your cybersecurity career! 🛡️**
