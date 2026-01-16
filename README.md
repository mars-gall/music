# YouTube Playlist Player

A pure browser-based web application that allows you to paste YouTube music video links and build a custom playlist that you can play directly in the browser. Works on Chromebooks, tablets, and any device with a web browser.

## ✨ Features

- 🎵 Paste any YouTube video URL
- 🎯 Build custom playlists by adding videos one at a time
- ▶️ Play videos directly in the browser with YouTube's player
- ⏮️ Navigate between videos in your playlist
- 📱 Fully responsive - works on Chromebooks, tablets, phones
- 🎨 Beautiful UI with YouTube red accent colors
- 💾 Playlists stored in browser (persists on refresh)
- 🌐 No backend required - runs entirely in the browser

## 🚀 Quick Start (Easiest Method)

### Option 1: Use the Hosted Version (Recommended for Chromebook)
Simply visit the deployed version at:
```
https://mars-gall.github.io/music
```

(Replace with your actual GitHub Pages URL once deployed)

### Option 2: Run Locally with Node.js

1. **Install Node.js** from [nodejs.org](https://nodejs.org/)

2. **Clone and install dependencies:**
   ```bash
   cd /workspaces/music
   npm run install-all
   npm run dev
   ```

3. **Open in browser:**
   ```
   http://localhost:5173
   ```

## 📋 Setup YouTube API Key

All versions require a free YouTube Data API key:

### Step 1: Get API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable "YouTube Data API v3" 
4. Create an API key (credentials → API key)
5. Copy your API key

### Step 2: Enter API Key in App
1. Click the ⚙️ (settings) button in the top right
2. Paste your API key
3. Click "Save"

The app will save your key in your browser's local storage so you don't have to enter it every time.

## 📖 How to Use

1. **Open the app** (hosted or local)
2. **Enter your YouTube API key** (⚙️ button, first time only)
3. **Add videos:**
   - Copy a YouTube video link
   - Paste it into the input field
   - Click "Add to Playlist"
   - Repeat to build your playlist
4. **Play videos:**
   - Click on any video in the queue to start playing
   - Use Previous/Next buttons to navigate
   - Click "Play" to start, "Pause" to stop
   - Click ✕ to remove videos from the playlist
5. **Auto-advance:**
   - The app automatically plays the next video when one ends

## 🌐 Supported YouTube URL Formats

- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`
- `https://www.youtube.com/embed/VIDEO_ID`
- Just the video ID: `VIDEO_ID`

## 📁 Project Structure

```
music/
├── client/                 # React frontend (all you need!)
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── styles/        # CSS stylesheets
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── package.json          # Root package.json
└── README.md
```

## 🚀 Deploy Your Own (Free Options)

### GitHub Pages
```bash
# Build the app
npm run build

# Push the dist folder to gh-pages branch
# Visit: https://yourusername.github.io/music
```

### Netlify
1. Push to GitHub
2. Connect repository to Netlify
3. Set build command: `cd client && npm run build`
4. Set publish directory: `client/dist`
5. Deploy!

### Vercel
1. Push to GitHub
2. Import project in Vercel
3. Vercel auto-detects the build settings
4. Deploy!

## 🛠️ Technologies

- **Frontend**: React, Vite
- **Player**: YouTube IFrame Player API
- **Metadata**: YouTube Data API v3
- **Storage**: Browser LocalStorage
- **No Backend Required**: Pure frontend app!

## ❓ Troubleshooting

### "API Key Required" Error
- Click ⚙️ to enter your YouTube API key
- Get a free key from [Google Cloud Console](https://console.cloud.google.com/)

### Videos won't load
- Make sure your YouTube API key has "YouTube Data API v3" enabled
- Check that the video URL is valid and the video still exists
- Try different YouTube URL formats

### Playlist disappeared after refresh
- Your playlist is stored in browser storage
- Using private/incognito mode won't persist data
- Clear browser cache/data will clear your playlist

### App works but no video plays
- Make sure the YouTube IFrame is properly embedded
- Check browser console (F12) for errors
- Try a different video URL

## ✅ What Works

- ✅ Add YouTube videos by URL
- ✅ Play videos directly in browser
- ✅ Navigate playlist with Previous/Next
- ✅ Automatic next video on completion
- ✅ Remove videos from playlist
- ✅ Save API key locally
- ✅ Works on Chromebook
- ✅ Works offline after first load
- ✅ Mobile responsive

## 💡 Notes

- This is a pure frontend application - no backend server needed
- Your API key is stored in your browser's local storage
- The app works on any device with a web browser
- The YouTube player is embedded from YouTube (requires internet)
- API key is free tier limited to 10,000 requests/day (plenty for personal use)

## 📄 License

MIT

## 🤝 Contributing

Feel free to fork and improve!

---

**Made for Chromebooks and all browsers!** 🚀