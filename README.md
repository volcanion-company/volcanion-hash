# 🔐 Volcanion Hash

A modern, security-focused static web application for cryptographic operations. Generate strong passwords, hash data, encrypt/decrypt content, and encode/decode text - all running locally in your browser with zero dependencies.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![No Dependencies](https://img.shields.io/badge/dependencies-none-brightgreen.svg)](package.json)
[![Security: Web Crypto API](https://img.shields.io/badge/security-Web%20Crypto%20API-blue.svg)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)

## ✨ Features

### 🔓 Password Generator (Available Now)
- **Customizable Length**: 8-64 characters
- **Character Types**: Uppercase, lowercase, numbers, special characters
- **Smart Options**: Exclude ambiguous characters (O, 0, l, I, 1)
- **Strength Analysis**: Real-time entropy calculation and visual strength indicator
- **Quick Actions**: One-click copy and regenerate
- **Visual Feedback**: Smooth animations and toast notifications

### 🚧 Coming Soon
- **Hash Tools**: MD5, SHA-1, SHA-256, SHA-512, HMAC
- **Encryption/Decryption**: AES-GCM, RSA
- **Encoding/Decoding**: Base64, URL, Hex, Unicode

## 🚀 Quick Start

### Option 1: Direct Open (Simplest)
```bash
# Just open index.html in your browser
# No installation required!
```

### Option 2: Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server

# Then open http://localhost:8000
```

### Option 3: VS Code Live Server
1. Install Live Server extension
2. Right-click `index.html`
3. Select "Open with Live Server"

## 📋 Requirements

- Modern web browser with:
  - ES6 Modules support
  - Web Crypto API
  - CSS Grid and Flexbox

**Supported Browsers:**
- Chrome 61+
- Firefox 60+
- Safari 11+
- Edge 79+

## 🏗️ Architecture

### Project Structure
```
volcanion-hash/
├── index.html                      # Entry point
├── src/
│   ├── main.js                    # Application bootstrap
│   ├── core/
│   │   ├── app.js                 # App initialization & feature registry
│   │   └── router.js              # Hash-based routing
│   ├── features/
│   │   ├── password-generator/
│   │   │   ├── index.js           # Feature entry point
│   │   │   ├── logic.js           # Password generation logic
│   │   │   └── ui.js              # UI components
│   │   └── placeholder/
│   │       └── index.js           # Placeholder for future features
│   ├── shared/
│   │   ├── crypto-utils.js        # Cryptographic utilities
│   │   └── dom.js                 # DOM helpers
│   └── styles/
│       └── main.css               # Global styles
├── README.md
├── ARCHITECTURE.md                # Detailed architecture documentation
├── CONTRIBUTING.md                # Contribution guidelines
└── LICENSE
```

### Core Principles

1. **Feature-Based Modules**: Each tool is self-contained
2. **No Build Step**: Pure HTML, CSS, and JavaScript
3. **Zero Dependencies**: No external libraries
4. **Security First**: Web Crypto API for all cryptographic operations
5. **Extensible**: Easy to add new features

## 🔒 Security

This application prioritizes security at every level:

### Cryptographically Secure Random Generation
- ✅ Uses **Web Crypto API** (`crypto.getRandomValues()`)
- ✅ **Never** uses `Math.random()` for passwords
- ✅ Unbiased random integer generation
- ✅ Secure Fisher-Yates shuffle

### Password Strength Analysis
```
Entropy = log₂(character_pool_size ^ length)

Strength Levels:
- Weak:        < 40 bits
- Medium:      40-60 bits
- Strong:      60-80 bits
- Very Strong: 80+ bits
```

### Privacy & Offline Operation
- ✅ No server communication
- ✅ No data collection or analytics
- ✅ No external dependencies
- ✅ Works completely offline
- ✅ Passwords never leave your device

### Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';">
```

## 🎨 Design

### User Interface
- **Clean & Minimal**: Focus on functionality
- **Dark Mode**: Automatic system preference detection
- **Responsive**: Desktop and mobile optimized
- **Accessible**: WCAG 2.1 compliant

### CSS Architecture
- CSS Variables for theming
- Mobile-first responsive design
- Dark mode via `prefers-color-scheme`
- Smooth animations with `prefers-reduced-motion` support

## 🛠️ Development

### Adding a New Feature

1. **Create Feature Directory**
```bash
mkdir -p src/features/your-feature
```

2. **Create Entry Point** (`src/features/your-feature/index.js`)
```javascript
export async function init(container) {
  // Your feature initialization code
  container.innerHTML = '<h1>Your Feature</h1>';
}
```

3. **Register in App** (`src/core/app.js`)
```javascript
const FEATURES = [
  // ... existing features
  {
    id: 'your-feature',
    label: 'Your Feature',
    icon: '🎯',
    available: true,
    loader: async (container) => {
      const module = await import('../features/your-feature/index.js');
      return module.init(container);
    }
  }
];
```

That's it! Your feature is now integrated.

### Code Style Guidelines
- Use ES6+ features
- Prefer `const` over `let`
- Use async/await for asynchronous operations
- Add comprehensive JSDoc comments
- Follow existing naming conventions

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

## 📊 Password Strength Examples

| Configuration | Length | Character Pool | Entropy | Strength |
|--------------|--------|----------------|---------|----------|
| Lowercase only | 16 | 26 | 75 bits | Strong |
| Lower + Upper | 16 | 52 | 91 bits | Very Strong |
| Lower + Upper + Numbers | 16 | 62 | 95 bits | Very Strong |
| All character types | 16 | 94 | 105 bits | Very Strong |
| All character types | 20 | 94 | 131 bits | Very Strong |

**Recommendation**: Use 16+ characters with all character types enabled (105+ bits entropy)

## 🧪 Testing

### Manual Testing Checklist
- [ ] Password generation works
- [ ] All character type options work
- [ ] Copy to clipboard functions
- [ ] Strength indicator updates correctly
- [ ] Dark mode switches properly
- [ ] Mobile responsive layout
- [ ] Keyboard navigation works
- [ ] Screen reader accessible

### Browser Testing
Test in multiple browsers to ensure compatibility:
- Chrome/Edge (Chromium)
- Firefox
- Safari
- Mobile browsers

## 📚 Documentation

- **[ARCHITECTURE.md](ARCHITECTURE.md)**: Detailed architecture and design decisions
- **[CONTRIBUTING.md](CONTRIBUTING.md)**: How to contribute to the project
- **[QUICK_START.md](QUICK_START.md)**: User guide and troubleshooting
- **[LICENSE](LICENSE)**: MIT License

## 🗺️ Roadmap

### Phase 1: Foundation ✅
- [x] Project structure
- [x] Routing system
- [x] Password generator
- [x] Strength indicator
- [x] Copy to clipboard
- [x] Dark mode

### Phase 2: Hash Tools 🚧
- [ ] MD5 hashing
- [ ] SHA-1 hashing
- [ ] SHA-256 hashing
- [ ] SHA-512 hashing
- [ ] HMAC generation
- [ ] File hash support

### Phase 3: Encryption 🚧
- [ ] AES-GCM encryption/decryption
- [ ] RSA key generation
- [ ] RSA encryption/decryption
- [ ] Secure key storage

### Phase 4: Encoding 🚧
- [ ] Base64 encode/decode
- [ ] URL encode/decode
- [ ] Hex conversion
- [ ] Unicode utilities

### Phase 5: Enhancements 📝
- [ ] Export/import settings
- [ ] Custom character sets
- [ ] Passphrase generator
- [ ] Password history (local only)
- [ ] Bulk password generation

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for:
- Code of conduct
- Development setup
- Pull request process
- Coding standards
- Security guidelines

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Web Crypto API for secure random generation
- Modern CSS features for theming and responsive design
- The open-source community for inspiration

## 💡 Why Volcanion Hash?

- **🔒 Security**: Cryptographically secure from the ground up
- **🚀 Performance**: No build step, no dependencies, instant load
- **🎨 Modern**: Clean UI with dark mode and responsive design
- **🔧 Extensible**: Modular architecture for easy feature addition
- **📚 Educational**: Well-documented code for learning
- **🌐 Universal**: Works offline, no server required
- **♿ Accessible**: WCAG 2.1 compliant

## 📞 Support

- **Documentation**: Check [QUICK_START.md](QUICK_START.md)
- **Issues**: [GitHub Issues](../../issues)
- **Security**: See [CONTRIBUTING.md](CONTRIBUTING.md#security) for reporting vulnerabilities

## 🌟 Star History

If you find this project useful, please consider giving it a star! ⭐

---

**Built with ❤️ by Volcanion Company**

*Making cryptography accessible, secure, and easy to use.*
