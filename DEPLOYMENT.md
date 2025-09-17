# Deployment Guide for ScrapMih

## 🚀 GitHub + Vercel Deployment

This application is fully configured for seamless deployment on GitHub and Vercel.

## Prerequisites

- GitHub account
- Vercel account (free tier available)
- Git installed locally

## Step-by-Step Deployment

### 1. Push to GitHub

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: ScrapMih University Scraper"

# Create GitHub repository (via GitHub web interface)
# Then add remote and push
git remote add origin https://github.com/YOUR_USERNAME/scrapmih.git
git branch -M main
git push -u origin main
```

### 2. Deploy to Vercel

#### Option A: Vercel Dashboard (Recommended)
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your `scrapmih` repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

#### Option B: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from project directory
vercel

# Deploy to production
vercel --prod
```

## ✅ What's Already Configured

### Vercel Configuration
- ✅ `vercel.json` with proper function timeouts
- ✅ Next.js 14 App Router support
- ✅ API routes configured for serverless functions
- ✅ Environment variables setup

### GitHub Ready
- ✅ `.gitignore` with all necessary exclusions
- ✅ Clean project structure
- ✅ No sensitive data in repository

### Production Optimizations
- ✅ Puppeteer configured for serverless environment
- ✅ Error handling and fallbacks
- ✅ Mock data for development/testing
- ✅ Responsive design for all devices

## 🔧 Environment Variables (Optional)

If you need to add API keys or other secrets:

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add any required variables:
   - `GOOGLE_MAPS_API_KEY` (if using Google Maps API)
   - `DATABASE_URL` (if adding database)
   - `NODE_ENV=production` (automatically set)

## 📊 Deployment Features

### Automatic Features
- **Auto-deployment**: Every push to main branch triggers deployment
- **Preview deployments**: Pull requests get preview URLs
- **Edge functions**: API routes run on Vercel's edge network
- **CDN**: Static assets served from global CDN

### Performance
- **Serverless functions**: Scale automatically with traffic
- **Edge caching**: Fast response times worldwide
- **Image optimization**: Automatic image optimization
- **Bundle optimization**: Automatic code splitting

## 🚨 Important Notes

### Puppeteer on Vercel
- Puppeteer is configured to work in Vercel's serverless environment
- Uses headless Chrome with optimized settings
- May have cold start delays (2-3 seconds) on first request

### Rate Limiting
- Vercel has built-in rate limiting for API routes
- Scraping function has 5-minute timeout
- Consider implementing additional rate limiting for production

### Data Storage
- Currently uses in-memory storage (resets on each deployment)
- For persistent data, consider adding:
  - Vercel KV (Redis)
  - PlanetScale (MySQL)
  - MongoDB Atlas
  - Supabase (PostgreSQL)

## 🔍 Testing Deployment

### Local Testing
```bash
# Test production build locally
npm run build
npm start
```

### Vercel Testing
1. Deploy to preview environment
2. Test all functionality:
   - Region selection
   - University scraping
   - Data export
   - Mobile responsiveness

## 📈 Monitoring

### Vercel Analytics
- Built-in analytics dashboard
- Performance metrics
- Error tracking
- Real-time logs

### Custom Monitoring
- Add error tracking (Sentry, LogRocket)
- Performance monitoring (Web Vitals)
- Uptime monitoring (UptimeRobot)

## 🛠 Troubleshooting

### Common Issues

1. **Build Failures**
   - Check Node.js version (18+ required)
   - Verify all dependencies are installed
   - Check for TypeScript errors

2. **API Timeouts**
   - Increase function timeout in `vercel.json`
   - Optimize scraping logic
   - Add progress indicators

3. **Puppeteer Issues**
   - Ensure headless mode is enabled
   - Check Chrome arguments
   - Verify serverless compatibility

### Support
- Vercel Documentation: https://vercel.com/docs
- Next.js Documentation: https://nextjs.org/docs
- GitHub Issues: Create issue in repository

## 🎉 Success!

Once deployed, your ScrapMih app will be available at:
- **Production**: `https://your-app-name.vercel.app`
- **Preview**: `https://your-app-name-git-branch.vercel.app`

The app is now live and ready to scrape university data from Google Maps across all regions in the Philippines!
