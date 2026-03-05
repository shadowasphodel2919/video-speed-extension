# Video Speed Controller - Chrome Extension

A powerful Chrome extension that gives you complete control over video playback speed on any website!

![Extension Icon](C:/Users/t2905/.gemini/antigravity/brain/ab1aac0a-7c5e-4bf1-b825-bdfb97a2bbbd/extension_icon_128_1769580349335.png)

## ✨ Features

- **Universal Compatibility**: Works on any website with video content (YouTube, Netflix, Vimeo, etc.)
- **Speed Range**: Control playback from 0.25x to 6.0x
- **Multiple Control Methods**:
  - Interactive popup with slider and preset buttons
  - Keyboard shortcuts for quick adjustments
  - Real-time speed indicator overlay
- **Persistent Settings**: Your preferred speed is saved and applied automatically
- **Beautiful UI**: Modern, premium design with smooth animations

## 🚀 Installation

### Method 1: Load Unpacked Extension (Developer Mode)

1. **Open Chrome Extensions Page**
   - Navigate to `chrome://extensions/` in your Chrome browser
   - Or click the three dots menu → Extensions → Manage Extensions

2. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

3. **Load the Extension**
   - Click the "Load unpacked" button
   - Navigate to the extension folder: `C:\Users\t2905\.gemini\antigravity\scratch\video-speed-extension`
   - Select the folder and click "Select Folder"

4. **Pin the Extension** (Optional)
   - Click the puzzle piece icon in Chrome toolbar
   - Find "Video Speed Controller" and click the pin icon

## 📖 How to Use

### Using the Popup Interface

1. Click the extension icon in your Chrome toolbar
2. The popup will show:
   - Current playback speed
   - Number of videos detected on the page
   - Speed slider for fine control
   - Preset speed buttons (0.5x, 0.75x, 1x, 1.5x, 2x, 3x, 4x, 6x)
   - Control buttons for increase/decrease/reset

### Keyboard Shortcuts

- **Increase Speed**: `Ctrl+Shift+→` (Right Arrow)
- **Decrease Speed**: `Ctrl+Shift+←` (Left Arrow)
- **Reset to 1x**: `Ctrl+Shift+0`

### Speed Indicator

When you change the speed, a beautiful overlay will appear in the top-right corner of the page showing the current speed. It automatically fades after 1.5 seconds.

## 🎯 Testing the Extension

### Quick Test Sites

Try the extension on these popular video platforms:

1. **YouTube**: [https://www.youtube.com](https://www.youtube.com)
2. **Vimeo**: [https://vimeo.com](https://vimeo.com)
3. **HTML5 Video Demo**: [https://www.w3schools.com/html/html5_video.asp](https://www.w3schools.com/html/html5_video.asp)

### Test Steps

1. Open any video website
2. Start playing a video
3. Click the extension icon to open the popup
4. Try different methods:
   - Move the slider
   - Click preset buttons
   - Use keyboard shortcuts
5. Verify the speed indicator appears on the page
6. Refresh the page and verify your speed preference is remembered

## 📁 Project Structure

```
video-speed-extension/
├── manifest.json       # Extension configuration
├── content.js          # Video detection and control logic
├── popup.html          # Popup interface structure
├── popup.css           # Premium styling
├── popup.js            # Popup functionality
├── icon16.png          # Extension icon (16x16)
├── icon48.png          # Extension icon (48x48)
└── icon128.png         # Extension icon (128x128)
```

## 🎨 Features Breakdown

### Auto-Detection
- Automatically detects all `<video>` elements on the page
- Works with dynamically loaded videos
- Monitors DOM for new videos added after page load

### Speed Persistence
- Saves your preferred speed using Chrome's storage sync
- Automatically applies saved speed when videos start playing
- Speed preference syncs across your Chrome browsers (if signed in)

### Visual Feedback
- Real-time speed display in popup
- On-page speed indicator overlay
- Active state highlighting for current speed preset

## 🛠️ Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **Permissions**: 
  - `activeTab`: Access current tab's content
  - `storage`: Save user preferences
- **Content Script**: Runs on all URLs to detect and control videos
- **No Background Service Worker**: Lightweight and efficient

## 💡 Tips

1. **Multiple Videos**: If a page has multiple videos, the extension controls all of them simultaneously
2. **Custom Shortcuts**: You can customize keyboard shortcuts in Chrome:
   - Go to `chrome://extensions/shortcuts`
   - Find "Video Speed Controller"
   - Click the pencil icon to edit shortcuts
3. **Speed Increments**: The slider moves in 0.25x increments for smooth control

## 🔧 Troubleshooting

**Extension not working on a site?**
- Refresh the page after installing the extension
- Some sites may block content scripts (rare)
- Check if videos are loaded in iframes (may require additional permissions)

**Keyboard shortcuts not working?**
- Make sure no other extension is using the same shortcuts
- Check Chrome's extension shortcuts settings

**Speed resets after refresh?**
- Check if Chrome's storage permissions are enabled
- Try setting the speed again and verify the popup shows the correct value

## 📝 Notes

- The extension is purely client-side and doesn't collect any data
- Works offline once installed
- Lightweight with minimal performance impact

---

**Enjoy controlling your video playback speed! 🎬✨**
