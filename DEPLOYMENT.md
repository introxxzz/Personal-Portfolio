# Deployment Guide

This guide will help you deploy your portfolio to various platforms.

## 🚀 Quick Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Steps:

1. **Push to GitHub** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/introxxzz/abdul-portfolio.git
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Done!** Your site will be live at `https://your-project.vercel.app`

### Custom Domain (Optional):
- Go to Project Settings → Domains
- Add your custom domain
- Update DNS records as instructed

---

## 🌐 Deploy to Netlify

### Steps:

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify init
   netlify deploy --prod
   ```

3. **Or use Netlify UI**:
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop your `.next` folder
   - Or connect your GitHub repository

### Build Settings:
- **Build command:** `npm run build`
- **Publish directory:** `.next`

---

## 📦 Deploy to GitHub Pages

GitHub Pages doesn't support Next.js server-side features, so you'll need to export as static:

1. **Update `next.config.js`**:
   ```javascript
   module.exports = {
     output: 'export',
     images: {
       unoptimized: true,
     },
   }
   ```

2. **Build and export**:
   ```bash
   npm run build
   ```

3. **Deploy**:
   - Push the `out` folder to `gh-pages` branch
   - Enable GitHub Pages in repository settings

---

## 🐳 Deploy with Docker

1. **Create `Dockerfile`**:
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. **Build and run**:
   ```bash
   docker build -t abdul-portfolio .
   docker run -p 3000:3000 abdul-portfolio
   ```

---

## ⚙️ Environment Variables

If you need environment variables in production:

### Vercel:
- Go to Project Settings → Environment Variables
- Add your variables
- Redeploy

### Netlify:
- Go to Site Settings → Build & Deploy → Environment
- Add your variables
- Trigger new deploy

---

## 🔍 Post-Deployment Checklist

- [ ] Test all sections load correctly
- [ ] Verify contact form works
- [ ] Check mobile responsiveness
- [ ] Test all navigation links
- [ ] Verify images load properly
- [ ] Check social media links
- [ ] Test resume download link
- [ ] Verify animations are smooth
- [ ] Check console for errors
- [ ] Test on different browsers

---

## 🐛 Troubleshooting

### Build Fails
- Clear `.next` folder: `rm -rf .next`
- Delete `node_modules`: `rm -rf node_modules`
- Reinstall: `npm install`
- Try building again: `npm run build`

### Images Not Loading
- Ensure images are in `public/` folder
- Check image paths are correct
- For Vercel, images work automatically
- For static export, use `unoptimized: true`

### Contact Form Not Working
- Verify Formspree endpoint is correct
- Check network tab for errors
- Ensure CORS is enabled
- Test with Formspree dashboard

---

## 📊 Performance Optimization

After deployment, check performance:

1. **Lighthouse Audit**:
   - Open DevTools → Lighthouse
   - Run audit
   - Fix any issues

2. **Vercel Analytics** (if using Vercel):
   - Enable in project settings
   - Monitor real user metrics

3. **Image Optimization**:
   - Use WebP format
   - Compress images
   - Use Next.js Image component

---

## 🔄 Continuous Deployment

### Automatic Deploys:
- Vercel/Netlify automatically deploy on git push
- Set up branch previews for testing
- Use production branch for live site

### Manual Deploys:
```bash
# Vercel
vercel --prod

# Netlify
netlify deploy --prod
```

---

## 📞 Support

If you encounter issues:
- Check [Next.js Documentation](https://nextjs.org/docs)
- Visit [Vercel Support](https://vercel.com/support)
- Open an issue on GitHub

---

**Happy Deploying! 🚀**
