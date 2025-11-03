# Automatic Page Pinger

<div align="center">

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=google-chrome&logoColor=white)
![Version](https://img.shields.io/badge/version-1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

A modern Chrome extension that automatically pings web pages at regular intervals. Perfect for keeping forum topics active, monitoring pages, or maintaining activity on specific URLs.

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Contributing](#-contributing) • [License](#-license)

</div>

---

<div align="center">

<img src="https://github.com/mstfbysl/automatic-page-pinger/raw/main/assets/screenshot.png" alt="Screenshot" width="600">

</div>

---

## 🚀 Features

- **⚡ Automatic Pinging**: Automatically ping web pages at configurable intervals (1-60 minutes)
- **🎨 Modern UI**: Beautiful, intuitive interface with gradient design and smooth animations
- **✏️ Inline Editing**: Edit page settings directly without popups - clean, modern UX
- **🔄 Real-time Status**: View next ping time and current status for each page
- **🔄 Toggle Control**: Easily enable/disable individual pages with toggle switches
- **▶️ Manual Trigger**: Manually trigger a ping anytime with a single click
- **💾 Persistent Storage**: All your settings are saved automatically
- **📱 Responsive Design**: Clean, modern interface that looks great

## 📦 Installation

### Chrome Extension Requirements

Before installing, ensure you meet the following requirements:

#### System Requirements
- **Operating System**: Windows 10+, macOS 10.13+, or Linux (any modern distribution)
- **Browser**: Google Chrome 88+ or any Chromium-based browser
- **Manifest V3**: This extension uses Manifest V3 (included in Chrome 88+)

#### Browser Compatibility
| Browser | Minimum Version | Status |
|---------|----------------|--------|
| Google Chrome | 88+ | ✅ Fully Supported |
| Microsoft Edge | 88+ | ✅ Fully Supported |
| Brave | 1.20+ | ✅ Fully Supported |
| Opera | 74+ | ✅ Fully Supported |
| Firefox | ❌ | Not Supported (uses Chromium-specific APIs) |
| Safari | ❌ | Not Supported (requires native app) |

#### Required Permissions
This extension requires the following permissions (as defined in `manifest.json`):
- **Storage**: Save and retrieve your page configurations
- **Alarms**: Schedule automatic pings at specified intervals
- **Tabs**: Open pages in background tabs for pinging

*Note: All permissions are used only for the stated functionality and no data is sent to external servers.*

### Method 1: Load Unpacked Extension (For Development)

1. **Download the Extension**
   ```bash
   git clone https://github.com/mstfbysl/automatic-page-pinger.git
   cd automatic-page-pinger
   ```

2. **Open Chrome Extensions Page**
   - Navigate to `chrome://extensions/` in your Chrome browser
   - Or go to: **Menu (⋮) → More Tools → Extensions**

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the Extension**
   - Click "Load unpacked" button
   - Select the `automatic-page-pinger` folder you just cloned
   - The extension will appear in your extensions list

5. **Pin the Extension** (Optional)
   - Click the puzzle piece icon (🧩) in Chrome toolbar
   - Find "Automatic Page Pinger" and click the pin icon (📌) to keep it accessible

### Method 2: Install from Chrome Web Store (Coming Soon)

_Note: This extension is currently in development and not yet available on the Chrome Web Store._

## 📖 Usage

### Adding a Page

1. Click the extension icon in your Chrome toolbar
2. Fill in the form:
   - **Page Title**: A descriptive name for the page
   - **Page URL**: The full URL of the page to ping (e.g., `https://example.com/page.html`)
   - **Ping Interval**: Choose how often to ping (1, 5, 10, 15, 30, or 60 minutes)
3. Click **"Add Page"** button

### Managing Pages

- **Edit**: Click the ✏️ edit button to modify page settings inline
- **Enable/Disable**: Toggle the switch to enable or disable automatic pinging
- **Trigger Now**: Click the ▶️ button to manually ping the page immediately
- **Delete**: Click the 🗑️ button to remove a page

### Editing Pages

1. Click the ✏️ edit button on any page
2. The page will transform into edit mode with input fields
3. Modify the title, URL, or interval
4. Click **"✅ Save"** to save changes or **"❌ Cancel"** to discard
5. You can also press `Enter` to save or `Escape` to cancel

## 🛠️ Technical Details

### Architecture

- **Manifest Version**: 3 (latest Chrome extension standard)
- **Background Service Worker**: Handles scheduled pinging using Chrome Alarms API
- **Storage**: Chrome Storage API for persistent data
- **Permissions**: 
  - `storage`: Save page configurations
  - `alarms`: Schedule automatic pings
  - `tabs`: Open pages for pinging

### Browser Compatibility

- ✅ Google Chrome 88+
- ✅ Microsoft Edge 88+
- ✅ Brave Browser
- ✅ Opera Browser
- ✅ Other Chromium-based browsers

## 📁 Project Structure

```
automatic-page-pinger/
├── manifest.json          # Extension manifest (Manifest V3)
├── background.js           # Service worker for background tasks
├── popup.html             # Extension popup interface
├── popup.js               # Popup logic and UI interactions
├── styles.css             # Modern styling and animations
├── icon16.png             # Extension icon (16x16)
├── icon32.png             # Extension icon (32x32)
├── icon48.png             # Extension icon (48x48)
└── icon128.png            # Extension icon (128x128)
```

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Mustafa Büyüksoylu**

- GitHub: [@mstfbysl](https://github.com/mstfbysl)
- Portfolio Project

## 🙏 Acknowledgments

- Built with modern web technologies
- Designed for Chrome Extension Manifest V3
- UI inspired by modern design principles

## 📊 Project Status

✅ **Active Development** - Version 1.0

This is a portfolio project demonstrating:
- Chrome Extension development
- Manifest V3 implementation
- Modern JavaScript (ES6+)
- UI/UX design principles
- Clean code architecture

---

<div align="center">

⭐ Star this repo if you find it useful!

Made with ❤️ by [mstfbysl](https://github.com/mstfbysl)

</div>

