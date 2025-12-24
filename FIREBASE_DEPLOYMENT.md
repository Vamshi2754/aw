# 🔥 Firebase Hosting Deployment Guide

## Prerequisites

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

## Setup Steps

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name (e.g., "arthachain-website")
4. Enable Google Analytics (optional)
5. Create project

### 2. Initialize Firebase in Your Project
```bash
# Initialize Firebase (choose Hosting)
firebase init

# Select:
# - Hosting: Configure files for Firebase Hosting
# - Use existing project: Select your created project
# - Public directory: out
# - Single-page app: Yes
# - Overwrite index.html: No
```

### 3. Update .firebaserc
Replace "your-project-id" in `.firebaserc` with your actual Firebase project ID:
```json
{
  "projects": {
    "default": "arthachain-website"
  }
}
```

## Deployment Commands

### Build and Deploy
```bash
# Build the static site
npm run build

# Deploy to Firebase
firebase deploy
```

### Or use the combined command:
```bash
npm run deploy
```

### Preview before deploying:
```bash
# Serve locally to test
firebase serve
```

## Project Configuration

### ✅ Already Configured:
- `next.config.ts` - Static export enabled
- `firebase.json` - Hosting configuration
- `package.json` - Deployment scripts added

### Firebase Configuration (`firebase.json`):
- **Public directory**: `out` (Next.js static export folder)
- **Rewrites**: All routes redirect to index.html (SPA behavior)
- **Caching**: Optimized cache headers for assets
- **Ignore**: Excludes unnecessary files

## Deployment Process

1. **Build**: Next.js generates static files in `out/` folder
2. **Deploy**: Firebase uploads `out/` folder to hosting
3. **Live**: Your site is available at `https://your-project-id.web.app`

## Custom Domain (Optional)

1. In Firebase Console → Hosting
2. Click "Add custom domain"
3. Enter your domain (e.g., arthachain.com)
4. Follow DNS configuration steps
5. Firebase provides SSL certificate automatically

## Environment Variables

For production environment variables, create `.env.production`:
```bash
NEXT_PUBLIC_SITE_URL=https://your-project-id.web.app
```

## Useful Commands

```bash
# View deployment history
firebase hosting:channel:list

# Deploy to preview channel
firebase hosting:channel:deploy preview

# View logs
firebase functions:log

# Delete old deployments
firebase hosting:clone source-site-id:source-channel-id target-site-id:target-channel-id
```

## Troubleshooting

### Build Issues:
- Ensure all imports are correct
- Check for TypeScript errors: `npm run lint`
- Test build locally: `npm run build`

### Deployment Issues:
- Verify Firebase project ID in `.firebaserc`
- Check Firebase CLI login: `firebase login:list`
- Ensure `out/` folder exists after build

### 404 Errors:
- Check `firebase.json` rewrites configuration
- Ensure all routes are properly configured in Next.js

## Success! 🎉

After deployment, your ArthaChain website will be live at:
- **Firebase URL**: `https://your-project-id.web.app`
- **Custom Domain**: `https://your-domain.com` (if configured)

The site will have:
- ✅ Global CDN distribution
- ✅ Automatic SSL certificate
- ✅ Fast loading times
- ✅ Optimized caching
- ✅ 99.9% uptime guarantee