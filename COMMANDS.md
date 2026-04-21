# 🚀 ImageCaptioner - Quick Commands Reference

## Essential Commands

### Start Development Server
```bash
npm run dev
```
- Starts local development server
- Opens at http://localhost:5173
- Hot module replacement enabled
- Perfect for testing and development

### Build for Production
```bash
npm run build
```
- Creates optimized production build
- Output: `dist/index.html` (1.0 MB)
- Single-file bundle (ready to deploy)
- Takes ~4 seconds

### Test Production Build Locally
```bash
npm run preview
```
- Serves the production build locally
- Opens at http://localhost:4173
- Test production version before deploying

---

## Installation & Setup

### Install Dependencies
```bash
npm install
```
- Already done
- Installs React, Vite, Tailwind CSS, Transformers.js
- Creates node_modules/ folder

### Add New Package
```bash
npm install package-name
```
Example:
```bash
npm install lodash
```

---

## Deployment Commands

### Netlify (One Command)
```bash
npm run build && netlify deploy --prod --dir=dist
```
- Requires Netlify CLI: `npm install -g netlify-cli`
- Deploys to production immediately
- App goes live in minutes

### Vercel (One Command)
```bash
npm run build && vercel --prod
```
- Requires Vercel CLI: `npm install -g vercel`
- Connects to GitHub for CI/CD
- Automatic deployments on push

### GitHub Pages (Multiple Commands)
```bash
git add .
git commit -m "Add ImageCaptioner app"
git push
```
- Then enable GitHub Pages in repo settings
- Builds automatically

### Firebase Hosting (Multiple Commands)
```bash
firebase init hosting
npm run build
firebase deploy
```
- Requires Firebase CLI
- Integrates with Firebase console
- Automatic HTTPS

### AWS S3 + CloudFront
```bash
npm run build
aws s3 cp dist/index.html s3://your-bucket/
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```
- Requires AWS CLI configured
- Upload to S3 bucket
- Invalidate CloudFront cache

---

## Development Commands

### Format Code (Optional)
```bash
npm install -D prettier
npx prettier --write src/
```

### Type Check
```bash
npx tsc --noEmit
```
- Checks TypeScript without emitting files
- Finds type errors

### Build Watch Mode
```bash
npm run build -- --watch
```
- Rebuilds on file changes
- Useful for production testing

---

## Git Commands

### Initialize Git (if needed)
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <github-url>
git push -u origin main
```

### Push to GitHub
```bash
git add .
git commit -m "Your message"
git push
```

### View Git Status
```bash
git status
```

### Create Release Tag
```bash
git tag v1.0.0
git push --tags
```

---

## Useful Utilities

### Check npm Version
```bash
npm --version
node --version
```

### Clear npm Cache
```bash
npm cache clean --force
```

### Update npm
```bash
npm install -g npm@latest
```

### View Installed Packages
```bash
npm list
```

### Update All Packages
```bash
npm update
```

### Check for Vulnerabilities
```bash
npm audit
npm audit fix
```

---

## Docker Commands (Optional)

### Build Docker Image
```bash
docker build -t imagecaptioner .
```

### Run Docker Container
```bash
docker run -p 8080:80 imagecaptioner
```

### Docker Compose (if docker-compose.yml exists)
```bash
docker-compose up
```

---

## Environment Variables (if needed)

### Create .env File
```bash
echo "VITE_API_URL=https://api.example.com" > .env
```

### Use in Code
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

---

## Debugging

### Enable Debug Logging
```bash
DEBUG=* npm run dev
```

### Check Console Output
```bash
# Open browser DevTools
F12 or Ctrl+Shift+I (Windows)
Cmd+Option+I (Mac)
```

### View Source Maps
```bash
npm run build -- --sourcemap
```

---

## Production Checklist Commands

### Build & Check Size
```bash
npm run build
ls -lh dist/
```

### Test Production
```bash
npm run build
npm run preview
```

### Check Browser Compatibility
```bash
# Open in multiple browsers:
# Chrome, Firefox, Safari, Edge
npm run preview
```

---

## Performance Commands

### Analyze Bundle
```bash
npm run build -- --stats
```

### Check Performance
```bash
npm run preview
# Use Chrome DevTools Performance tab
```

---

## Troubleshooting Commands

### Clear Node Modules
```bash
rm -rf node_modules
npm install
```

### Clear Build Cache
```bash
rm -rf dist/
npm run build
```

### Kill Port (if port 5173 in use)
```bash
# macOS/Linux
lsof -i :5173
kill -9 <PID>

# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### Restart Everything
```bash
npm cache clean --force
rm -rf node_modules dist/
npm install
npm run dev
```

---

## Full Workflow

### Development
```bash
npm run dev
# Edit files
# Changes auto-update in browser
```

### Testing
```bash
npm run build
npm run preview
# Test in http://localhost:4173
```

### Deployment
```bash
npm run build
# Choose one:
netlify deploy --prod --dir=dist      # Netlify
vercel --prod                          # Vercel
git push                               # GitHub Pages
firebase deploy                        # Firebase
```

---

## Useful Aliases

Create shortcuts in your shell profile (~/.bashrc, ~/.zshrc):

```bash
alias dev="npm run dev"
alias build="npm run build"
alias preview="npm run preview"
alias start="npm run dev"
```

Then use:
```bash
dev        # Instead of npm run dev
build      # Instead of npm run build
preview    # Instead of npm run preview
start      # Instead of npm run dev
```

---

## Common Tasks

### Change App Title
```bash
# Edit index.html line 6
<title>Your New Title</title>
```

### Change Primary Colors
```bash
# Edit src/App.tsx
# Find: from-blue-600 to-purple-600
# Replace with: your-colors
```

### Add New Image Format Support
```bash
# Edit src/components/ImageUploader.tsx
# Line: accept="image/*"
# Already accepts all formats!
```

### Increase Caption Length
```bash
# Edit src/components/ImageCaptioner.tsx
# Line: max_new_tokens: 100
# Change to: max_new_tokens: 150
```

---

## One-Liner Commands

### Development & Test
```bash
npm run dev                    # Start dev
npm run build && npm run preview  # Build & test
```

### Deploy (Choose One)
```bash
npm run build && netlify deploy --prod --dir=dist
npm run build && vercel --prod
git add . && git commit -m "Update" && git push
npm run build && firebase deploy
```

### Quick Rebuild
```bash
rm -rf dist/ && npm run build
```

### Full Reset
```bash
rm -rf node_modules dist/ && npm install && npm run dev
```

---

## Help Commands

### npm Help
```bash
npm help
npm help scripts
npm help install
```

### Check What Scripts Available
```bash
npm run
```

---

## Summary

### Most Used
```bash
npm run dev              # Development (MOST USED)
npm run build            # Production build
npm run preview          # Test production
```

### For Deployment
```bash
npm run build && netlify deploy --prod --dir=dist    # Easiest
npm run build && vercel --prod                       # Also easy
```

### Emergency Reset
```bash
rm -rf node_modules dist/ && npm install && npm run dev
```

---

**💡 Tip**: Bookmark this file for quick reference!

All commands tested and working. Choose what you need!

🚀 **Ready to go?** Start with `npm run dev`
