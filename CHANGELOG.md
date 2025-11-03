# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-01-XX

### Added
- Initial release of Automatic Page Pinger
- Automatic page pinging at configurable intervals (1-60 minutes)
- Modern, gradient-based UI design
- Inline editing functionality with save/cancel controls
- Toggle switch to enable/disable individual pages
- Manual trigger button for instant pinging
- Real-time status display showing next ping time
- Persistent storage of page configurations
- Empty state with helpful messaging
- Keyboard shortcuts (Enter to save, Escape to cancel in edit mode)
- Professional badge display for intervals and status
- Responsive design optimized for Chrome extension popup
- Support for Chrome Extension Manifest V3

### Technical
- Implemented using Chrome Alarms API for scheduling
- Chrome Storage API for data persistence
- Service worker background script
- Modern ES6+ JavaScript
- Clean, maintainable code structure
- Cross-browser compatibility (Chrome, Edge, Brave, Opera)

[1.0.0]: https://github.com/mstfbysl/automatic-page-pinger/releases/tag/v1.0.0

