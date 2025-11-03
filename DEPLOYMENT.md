# CodeVibe Solutions - Deployment Guide 🚀

This guide covers multiple deployment options for CodeVibe Solutions, from simple static hosting to full-stack deployments.

## 🎯 Deployment Options Overview

| Option | Best For | Complexity | Cost | Features |
|--------|----------|------------|------|----------|
| **Static Hosting** | Quick launch | ⭐ Easy | Free | Frontend only, fallback data |
| **Vercel** | Modern deployment | ⭐⭐ Medium | Free tier | Full-stack, serverless |
| **Netlify** | Static + functions | ⭐⭐ Medium | Free tier | JAMstack, forms |
| **Heroku** | Traditional hosting | ⭐⭐⭐ Advanced | $7/month | Full backend |
| **AWS/Railway** | Production scale | ⭐⭐⭐⭐ Expert | Variable | Enterprise ready |

## 🚀 Quick Deploy (Recommended)

### **Option 1: Vercel (Full-Stack)**

**Step 1: Install Vercel CLI**
```bash
npm i -g vercel
```

**Step 2: Deploy**
```bash
cd codeVibe-Solutions
vercel --prod
```

**Step 3: Configure**
- Root Directory: `frontend`
- Build Command: (leave empty)
- Output Directory: (leave empty)

**Live in 2 minutes!** ✨

### **Option 2: Netlify (Static)**

**Step 1: Install Netlify CLI**
```bash
npm i -g netlify-cli
```

**Step 2: Deploy**
```bash
netlify deploy --prod --dir=frontend
```

**Step 3: Configure**
- Publish directory: `frontend`
- Build command: (leave empty)

### **Option 3: GitHub Pages (Free)**

**Step 1: Push to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

**Step 2: Enable GitHub Pages**
1. Go to repository Settings
2. Scroll to "Pages" section
3. Select source: "Deploy from a branch"
4. Branch: `main`
5. Folder: `/ (root)` or `/frontend`

**Step 3: Access**
Your site will be available at: `https://kapilbawane.github.io/codeVibe-Solutions/`

## 🛠️ Advanced Deployments

### **Full-Stack on Heroku**

**Step 1: Prepare for Heroku**
```bash
# Create Procfile
echo "web: cd backend && python app.py" > Procfile

# Create runtime.txt
echo "python-3.11.0" > runtime.txt
```

**Step 2: Deploy**
```bash
heroku create codevibe-solutions
heroku config:set FLASK_ENV=production
git push heroku main
```

**Step 3: Configure Environment**
```bash
heroku config:set SECRET_KEY=your-secret-key
heroku config:set DEBUG=False
```

### **Railway Deployment**

**Step 1: Install Railway CLI**
```bash
npm i -g @railway/cli
```

**Step 2: Deploy**
```bash
railway login
railway init
railway up
```

**Step 3: Configure**
- Add environment variables in Railway dashboard
- Set start command: `cd backend && python app.py`

### **Docker Deployment**

**Step 1: Build Images**
```bash
# Backend
docker build -t codevibe-backend ./backend

# Frontend (with nginx)
docker build -t codevibe-frontend ./frontend
```

**Step 2: Run with Docker Compose**
```bash
docker-compose up -d
```

## 🌐 Domain & SSL Setup

### **Custom Domain (Vercel)**
```bash
vercel domains add yourdomain.com
vercel domains verify yourdomain.com
```

### **Custom Domain (Netlify)**
1. Go to Netlify dashboard
2. Site settings → Domain management
3. Add custom domain
4. Configure DNS records

### **SSL Certificate**
All recommended platforms provide free SSL certificates automatically.

## 📊 Environment Configuration

### **Production Environment Variables**

**Backend (.env)**
```env
FLASK_ENV=production
DEBUG=False
SECRET_KEY=your-super-secret-key-here
DATABASE_URL=your-database-url
CORS_ORIGINS=https://yourdomain.com
```

**Frontend (config.js)**
```javascript
const config = {
  API_BASE_URL: process.env.NODE_ENV === 'production' 
    ? 'https://your-backend-url.com/api'
    : 'http://localhost:5002/api'
};
```

## 🔧 Build Optimization

### **Frontend Optimization**
```bash
# Minify CSS (optional)
npm install -g clean-css-cli
cleancss -o frontend/style.min.css frontend/style.css

# Optimize images (optional)
npm install -g imagemin-cli
imagemin frontend/images/* --out-dir=frontend/images/optimized
```

### **Backend Optimization**
```python
# Use production WSGI server
pip install gunicorn

# Start with gunicorn
gunicorn --bind 0.0.0.0:$PORT backend.app:app
```

## 📈 Performance & Monitoring

### **Performance Tips**
- Enable gzip compression
- Use CDN for static assets
- Implement caching headers
- Optimize images (WebP format)
- Minify CSS/JS files

### **Monitoring Setup**
```bash
# Add monitoring (optional)
pip install sentry-sdk[flask]
```

```python
# In app.py
import sentry_sdk
from sentry_sdk.integrations.flask import FlaskIntegration

sentry_sdk.init(
    dsn="your-sentry-dsn",
    integrations=[FlaskIntegration()]
)
```

## 🚨 Troubleshooting

### **Common Issues**

**CORS Errors:**
```python
# In backend/app.py
from flask_cors import CORS
CORS(app, origins=['https://yourdomain.com'])
```

**Build Failures:**
- Check Python version compatibility
- Verify all dependencies in requirements.txt
- Ensure environment variables are set

**Static Files Not Loading:**
- Check file paths are relative
- Verify case sensitivity
- Ensure files are committed to git

### **Debug Commands**
```bash
# Check deployment logs
vercel logs
netlify logs
heroku logs --tail

# Test locally
python backend/app.py
python -m http.server 8000 --directory frontend
```

## 📋 Pre-Deployment Checklist

- [ ] All files committed to git
- [ ] Environment variables configured
- [ ] API endpoints tested
- [ ] CORS settings updated
- [ ] Domain/SSL configured
- [ ] Performance optimized
- [ ] Error monitoring setup
- [ ] Backup strategy in place

## 🎉 Post-Deployment

### **Verify Deployment**
1. Test all program filters (All/Coding/GenAI/AWS)
2. Check enrollment forms work
3. Verify "Why Choose Us" modal
4. Test AWS certifications modal
5. Confirm responsive design on mobile

### **SEO & Analytics**
```html
<!-- Add to index.html -->
<meta name="description" content="CodeVibe Solutions - Where young minds and tech aspirations flourish in the AI era!">
<meta property="og:title" content="CodeVibe Solutions">
<meta property="og:description" content="Coding education for all ages - from kids to professionals">

<!-- Google Analytics (optional) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

## 🔄 Continuous Deployment

### **GitHub Actions (Optional)**
```yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

**Your CodeVibe Solutions platform is ready for the world! 🌍**

Choose the deployment option that best fits your needs and budget. All options will give you a professional, fast-loading website that showcases your coding education programs beautifully.