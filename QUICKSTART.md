# 🚀 Quick Start Guide - ImageScribe AI

Get up and running in 5 minutes!

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

## ⚡ Quick Setup (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Output:
```
VITE v7.2.4 ready in 100 ms

➜  Local:   http://localhost:5173/
```

### 3. Open in Browser
Visit: `http://localhost:5173/`

### 4. Start Using!
- Upload an image
- See caption generated automatically
- Translate to different languages
- Click "Speak Aloud" to hear it
- Copy text to clipboard

---

## 📸 Basic Usage (3 steps)

### Step 1: Upload Image
Click "Choose Image" or drag an image into the upload area

### Step 2: View Caption & Confidence
Wait 2-5 seconds for caption to generate. You'll see:
- AI-generated caption
- Confidence score (0-100%)

### Step 3: Translate & Listen
- Select a language from buttons
- Click "Speak Aloud" to hear the caption
- Click "Copy Text" to save to clipboard

---

## 🎯 Feature Quick Tour

### Translation
```
1. Caption generates in English
2. Click any language button (Spanish, French, etc.)
3. Translation appears instantly
```

### Text-to-Speech
```
1. Caption is displayed
2. Click "🔊 Speak Aloud" button
3. Listen to caption read aloud
4. Click again to stop
```

### Batch Processing
```
1. Click "Choose Images" in Batch Upload
2. Select multiple images
3. Click "Process X Images"
4. View results in gallery
5. Click thumbnails to switch between results
```

---

## 💾 Build for Production

### Create Production Build
```bash
npm run build
```

Output:
```
✓ built in 3.89s
dist/index.html 1,056.45 kB │ gzip: 269.75 kB
```

### Preview Production Build
```bash
npm run preview
```

---

## 🌍 Deploy Anywhere

### Deploy to Vercel (Easiest)
```bash
npm i -g vercel
vercel
```
Then answer the prompts. Done! ✨

### Deploy to Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod
```

### Deploy to GitHub Pages
```bash
# Update vite.config.ts base: '/repo-name/'
npm run build
# Push dist/ folder to gh-pages branch
```

---

## 🐛 Troubleshooting

### "Model is downloading, please wait..."
- **Normal**: First run downloads ML model (30-60 seconds)
- **Next Time**: Much faster due to caching

### "Translation not working"
- **Check**: Internet connection
- **Wait**: Google has daily limits (~200 req/day)
- **Workaround**: Use again in a few hours

### "No sound when clicking Speak"
- **Check**: Browser allows audio (might need permission)
- **Check**: System volume is on
- **Try**: Different browser
- **Try**: Reload page and try again

### "Image doesn't process"
- **Check**: Browser has JavaScript enabled
- **Try**: Smaller image (< 5MB)
- **Try**: Different image format (JPG works best)

---

## 📁 Project Structure

```
imagescribe-ai/
├── src/
│   ├── App.tsx                 # Main app
│   ├── components/             # React components
│   ├── hooks/                  # Custom hooks (AI logic)
│   ├── utils/                  # Helper functions
│   └── index.css               # Styles
├── index.html                  # HTML entry point
├── vite.config.ts              # Build config
├── tailwind.config.js          # Tailwind config
├── tsconfig.json               # TypeScript config
├── package.json                # Dependencies
└── dist/                       # Production build (after build)
```

---

## 🔧 Common Commands

```bash
# Development
npm run dev              # Start dev server

# Production
npm run build            # Build for production
npm run preview          # Preview production build

# Other
npm install              # Install dependencies
npm update               # Update packages
```

---

## ✨ Tips & Tricks

### Pro Tips
1. **Batch Multiple Images**: Drag 10+ images at once for faster processing
2. **Copy Multiple Languages**: Generate English, then translate to Spanish, French, etc.
3. **Speak Different Speeds**: Can't understand? Adjust speech rate (harder with TTS)
4. **Large Images**: Resize before upload for faster processing

### Keyboard Shortcuts
- `Esc`: Cancel batch processing
- `Ctrl+A`: Select all in text field
- `Ctrl+C`: Copy text to clipboard

### Helpful Links
- Report Bug: Check console errors
- Get Help: Read FEATURES.md
- Learn More: Read API_INTEGRATION_GUIDE.md
- Deploy Help: Read DEPLOYMENT_GUIDE.md

---

## 📱 Mobile Usage

### Supported Devices
- ✅ iPhone (Safari, Chrome)
- ✅ Android (Chrome, Firefox)
- ✅ iPad (Safari, Chrome)

### Best Experience
- Use recent device (iPhone 12+, Android 10+)
- Good WiFi connection recommended
- Portrait mode works best
- Larger screen better for UI

---

## 🎓 Learning Resources

### Understanding the App
1. Read FEATURES.md for all features
2. Read API_INTEGRATION_GUIDE.md for technical details
3. Explore source code in `src/` folder

### Key Technologies
- **React**: UI framework
- **Transformers.js**: AI models
- **Tailwind CSS**: Styling
- **Vite**: Build tool

---

## 📊 First-Time Performance Expectations

### First Launch
```
Page Load: ~1 second
Model Download: 30-60 seconds (one-time)
Total First Time: ~1-2 minutes
```

### Subsequent Uses
```
Page Load: ~1 second
Caption Generation: 2-5 seconds
Translation: <1 second
Each Caption: ~5-10 seconds total
```

### Batch Processing (5 images)
```
Total Time: ~15-30 seconds
Per Image: ~3-6 seconds
Progress: Shown in real-time
```

---

## 🎨 Customization Ideas

### Quick Tweaks
1. **Change Colors**: Edit hex codes in components
2. **Add Languages**: Update LANGUAGES array in CaptionDisplay.tsx
3. **Change Greeting**: Edit text in App.tsx header
4. **Adjust Confidence**: Change confidence calculation in useImageCaptioning.ts

---

## ❓ FAQs

**Q: Do I need API keys?**
A: No! Everything is free.

**Q: Is my image private?**
A: Yes! 100% processed locally in your browser.

**Q: How many images can I batch?**
A: Practical limit: 50-100 images per session.

**Q: Does it work offline?**
A: Partial. First load needs internet, then mostly works offline.

**Q: Can I use this commercially?**
A: Yes! It's free and open to use.

**Q: Will it work on older browsers?**
A: Requires modern browser (2020+).

**Q: How do I report bugs?**
A: Check console for errors and share details.

---

## 🎉 You're Ready!

That's it! You now have a fully functional AI image captioning application.

### Next Steps:
1. Explore all features
2. Try batch processing
3. Translate to different languages
4. Deploy to the web
5. Share with others

### Need Help?
- 📖 Read FEATURES.md for full documentation
- 🔧 Read API_INTEGRATION_GUIDE.md for technical info
- 🚀 Read DEPLOYMENT_GUIDE.md to deploy
- 📋 Read PROJECT_SUMMARY.md for overview

---

**Happy Captioning! 🎉**

Turn your images into intelligent descriptions!
