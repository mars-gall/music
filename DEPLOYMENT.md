# Deployment Guide for GitHub Pages

This guide will help you deploy the YouTube Playlist Player to GitHub Pages so it's accessible anywhere, including Chromebooks.

## Prerequisites

- GitHub account
- Repository with this code pushed to GitHub
- Git installed locally (or use GitHub web interface)

## Quick Deployment Steps

### 1. Update `vite.config.js` for GitHub Pages

Edit `/client/vite.config.js`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/music/',  // Change 'music' to your repository name
  server: {
    port: 5173,
  }
})
```

### 2. Build the App

```bash
npm run build
```

This creates a `client/dist` folder with all static files.

### 3. Deploy to GitHub Pages

#### Option A: Using Git Commands

```bash
# From the client folder
cd client

# Create/switch to gh-pages branch
git checkout --orphan gh-pages

# Remove all files except dist
git rm -rf .

# Move contents of dist to root
mv dist/* .
rmdir dist

# Add and commit
git add .
git commit -m "Deploy to GitHub Pages"

# Push to gh-pages branch
git push origin gh-pages

# Switch back to main
git checkout main
cd ..
```

#### Option B: Using `git subtree` (Simpler)

```bash
# Build the app
npm run build

# Deploy dist folder
git subtree push --prefix client/dist origin gh-pages
```

#### Option C: Manual Upload to GitHub Pages Settings

1. Build the app: `npm run build`
2. Go to your GitHub repository
3. Settings → Pages
4. Source: Select "Deploy from a branch"
5. Branch: Select "main" and folder "/(client/dist)" or create gh-pages branch
6. Save

### 4. Access Your App

After deployment, your app will be available at:

```
https://<your-username>.github.io/music/
```

Example: `https://mars-gall.github.io/music/`

## Automatic Deployment with GitHub Actions

Create a file `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm run install-all
      
      - name: Build
        run: npm run build
      
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./client/dist
          publish_branch: gh-pages
```

Then every time you push to main, the app automatically deploys!

## Important Notes

1. **API Key Security**: Your YouTube API key is stored in browser localStorage, not on the server, so it stays private
2. **CORS**: The app uses YouTube's official APIs which support CORS
3. **Domain**: After setup, your domain will be `your-username.github.io/music`
4. **Updates**: Simply push changes to main and they'll auto-deploy (if using GitHub Actions)

## Using Custom Domain

To use a custom domain with GitHub Pages:

1. Settings → Pages
2. Custom domain: Enter your domain
3. Add DNS records as GitHub instructs
4. Enable HTTPS

## Troubleshooting

**Blank Page After Deployment**
- Check browser console (F12) for errors
- Make sure `base` in vite.config.js matches your repo name
- Try clearing browser cache

**API Key Not Saving**
- GitHub Pages doesn't allow localStorage in some privacy modes
- Try in a regular (non-private) browser window
- Make sure you're on the right domain

**Videos Won't Play**
- Make sure you have a valid YouTube API key
- Check that the API key has YouTube Data API v3 enabled
- Try using a different browser

---

That's it! Your app is now live on the internet and works on Chromebooks! 🎉
