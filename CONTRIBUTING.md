# Contributing to Automatic Page Pinger

Thank you for your interest in contributing to Automatic Page Pinger! This document provides guidelines and instructions for contributing.

## 🤝 How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- **Description**: Clear description of the bug
- **Steps to Reproduce**: Step-by-step instructions
- **Expected Behavior**: What should happen
- **Actual Behavior**: What actually happens
- **Screenshots**: If applicable
- **Browser Version**: Chrome version and OS

### Suggesting Features

We welcome feature suggestions! Please create an issue with:
- **Feature Description**: Clear explanation of the feature
- **Use Case**: Why this feature would be useful
- **Proposed Implementation**: If you have ideas on how to implement it

### Code Contributions

1. **Fork the Repository**
   ```bash
   git clone https://github.com/mstfbysl/automatic-page-pinger.git
   cd automatic-page-pinger
   ```

2. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/your-bug-fix
   ```

3. **Make Your Changes**
   - Follow the code style guidelines below
   - Write clear, commented code
   - Test your changes thoroughly
   - Update documentation if needed

4. **Commit Your Changes**
   ```bash
   git commit -m "Add: descriptive commit message"
   ```
   Use clear, descriptive commit messages following conventional commits:
   - `Add:` for new features
   - `Fix:` for bug fixes
   - `Update:` for updates to existing features
   - `Refactor:` for code refactoring
   - `Docs:` for documentation changes

5. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Provide a clear description of your changes
   - Reference any related issues
   - Include screenshots if UI changes were made

## 📋 Code Style Guidelines

### JavaScript

- Use modern ES6+ syntax
- Use meaningful variable and function names
- Add comments for complex logic
- Follow existing code structure and patterns

```javascript
// Good
const getNextRunTime = (interval) => {
  const now = new Date();
  const nextRun = new Date(now.getTime() + interval * 60000);
  return nextRun.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
};

// Avoid
const g = (i) => { ... }
```

### HTML

- Use semantic HTML
- Maintain consistent indentation (2 spaces)
- Add comments for complex sections

### CSS

- Use modern CSS (flexbox, grid, CSS variables)
- Follow BEM naming conventions where applicable
- Keep selectors specific and avoid deep nesting
- Add comments for complex styling logic

```css
/* Good */
.url-item {
  display: flex;
  justify-content: space-between;
  padding: 16px 20px;
}

/* Avoid */
#container > div > div > .item { ... }
```

## 🧪 Testing

Before submitting a PR, please:

1. **Test in Chrome**
   - Load the extension in Chrome
   - Test all functionality related to your changes
   - Verify no console errors

2. **Test Edge Cases**
   - Empty inputs
   - Invalid URLs
   - Duplicate entries
   - Rapid clicking

3. **Check Browser Compatibility**
   - Test in Chrome 88+
   - Test in Edge (if possible)

## 📝 Pull Request Process

1. Ensure your code follows the style guidelines
2. Update documentation if you've changed functionality
3. Make sure all tests pass (if applicable)
4. Request review from maintainers
5. Address any feedback or requested changes

## 🎯 Development Setup

### Prerequisites

- Google Chrome 88 or higher
- Git
- Text editor or IDE

### Setup Steps

1. Clone the repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked" and select the project folder
5. Make your changes
6. Reload the extension to see changes

### Reloading Extension During Development

1. Go to `chrome://extensions/`
2. Click the reload icon (🔄) on the extension card
3. Or right-click the extension icon and select "Reload"

## 🐛 Debugging

### Popup Debugging

1. Right-click the extension icon
2. Select "Inspect popup"
3. Use Chrome DevTools to debug

### Background Service Worker Debugging

1. Go to `chrome://extensions/`
2. Find the extension
3. Click "service worker" link to open DevTools

## 📚 Resources

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Migration Guide](https://developer.chrome.com/docs/extensions/mv3/intro/)
- [Chrome Extensions API](https://developer.chrome.com/docs/extensions/reference/)

## ❓ Questions?

If you have questions about contributing:
- Open an issue with the `question` label
- Check existing issues and discussions
- Review the code and comments

## 🙏 Thank You!

Your contributions help make this project better for everyone. We appreciate your time and effort!

---

**Note**: By contributing, you agree that your contributions will be licensed under the same MIT License that covers the project.

