# Architecture Documentation

This document provides a comprehensive overview of the Volcanion Hash architecture, design decisions, and extensibility patterns.

## 📐 Table of Contents

- [Overview](#overview)
- [Core Principles](#core-principles)
- [Directory Structure](#directory-structure)
- [Layer Architecture](#layer-architecture)
- [Routing System](#routing-system)
- [Feature Module Pattern](#feature-module-pattern)
- [Security Architecture](#security-architecture)
- [UI/UX Design](#uiux-design)
- [Extension Points](#extension-points)
- [Performance Considerations](#performance-considerations)

## 🎯 Overview

Volcanion Hash is a **modular, security-first, static web application** for cryptographic operations. The architecture prioritizes:

1. **Modularity**: Features are independent and pluggable
2. **Security**: Web Crypto API used exclusively
3. **Simplicity**: No build process, no dependencies
4. **Extensibility**: Easy to add new features
5. **Maintainability**: Clear separation of concerns

## 🏛️ Core Principles

### 1. Feature-Based Architecture

Each tool (password generator, hash tools, etc.) is a **self-contained module** in its own directory.

**Benefits:**
- ✅ Features don't interfere with each other
- ✅ Easy to add/remove features
- ✅ Clear code organization
- ✅ Parallel development possible

### 2. No Build Step Required

Pure HTML, CSS, and JavaScript - **no compilation, bundling, or transpilation**.

**Benefits:**
- ✅ Instant development feedback
- ✅ Easy to understand and debug
- ✅ No tooling complexity
- ✅ Works by simply opening index.html

### 3. Zero Dependencies

No external libraries, frameworks, or CDN resources.

**Benefits:**
- ✅ Reduced attack surface
- ✅ No supply chain vulnerabilities
- ✅ Works completely offline
- ✅ Faster load times
- ✅ No dependency hell

### 4. Security First

All cryptographic operations use the **Web Crypto API**.

**Benefits:**
- ✅ Cryptographically secure random generation
- ✅ Standards-compliant implementations
- ✅ Browser-optimized performance
- ✅ No Math.random() vulnerabilities

## 📁 Directory Structure

```
volcanion-hash/
├── index.html                      # Entry point, HTML structure
├── src/
│   ├── main.js                     # Bootstrap script
│   │
│   ├── core/                       # Core application logic
│   │   ├── app.js                  # Feature registry & initialization
│   │   └── router.js               # Hash-based routing system
│   │
│   ├── features/                   # Feature modules (one per tool)
│   │   ├── password-generator/
│   │   │   ├── index.js            # Feature entry point
│   │   │   ├── logic.js            # Business logic (pure functions)
│   │   │   └── ui.js               # UI components & DOM manipulation
│   │   │
│   │   ├── hash-tools/             # Future feature
│   │   │   ├── index.js
│   │   │   ├── logic.js
│   │   │   └── ui.js
│   │   │
│   │   └── placeholder/            # Placeholder for unavailable features
│   │       └── index.js
│   │
│   ├── shared/                     # Shared utilities
│   │   ├── crypto-utils.js         # Cryptographic utilities
│   │   └── dom.js                  # DOM manipulation helpers
│   │
│   └── styles/                     # Styling
│       └── main.css                # Global styles with CSS variables
│
├── README.md                       # Project overview
├── CONTRIBUTING.md                 # Contribution guidelines
├── ARCHITECTURE.md                 # This file
├── QUICK_START.md                  # User guide
└── LICENSE                         # MIT License
```

### File Responsibilities

| File | Responsibility | Dependencies |
|------|---------------|--------------|
| `index.html` | HTML structure, app container | None |
| `src/main.js` | Bootstrap, initialization | `core/app.js` |
| `src/core/app.js` | Feature registry, menu generation | `core/router.js` |
| `src/core/router.js` | URL routing, feature loading | `shared/dom.js` |
| `src/features/*/index.js` | Feature entry point | Feature-specific |
| `src/features/*/logic.js` | Pure business logic | `shared/crypto-utils.js` |
| `src/features/*/ui.js` | DOM manipulation, events | `shared/dom.js`, `logic.js` |
| `src/shared/crypto-utils.js` | Crypto operations | Web Crypto API |
| `src/shared/dom.js` | DOM helpers | None |
| `src/styles/main.css` | All styling | None |

## 🏗️ Layer Architecture

```
┌─────────────────────────────────────────┐
│           index.html (Entry)            │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│         src/main.js (Bootstrap)         │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│              Core Layer                 │
│  ┌──────────────────────────────────┐  │
│  │  app.js (Feature Registry)       │  │
│  │  router.js (Navigation)          │  │
│  └──────────────────────────────────┘  │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│            Feature Layer                │
│  ┌──────────────────────────────────┐  │
│  │  password-generator/             │  │
│  │  hash-tools/                     │  │
│  │  encrypt-decrypt/                │  │
│  │  encode-decode/                  │  │
│  └──────────────────────────────────┘  │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│            Shared Layer                 │
│  ┌──────────────────────────────────┐  │
│  │  crypto-utils.js                 │  │
│  │  dom.js                          │  │
│  └──────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

### Layer Communication Rules

1. **Downward Dependencies Only**: Upper layers can depend on lower layers, never the reverse
2. **Feature Isolation**: Features cannot import from other features
3. **Shared Utilities**: Common code goes in the shared layer

## 🔀 Routing System

### Hash-Based Routing

Uses **URL hash** for client-side routing without page reloads.

**URLs:**
```
/#/password-generator  → Password Generator
/#/hash-tools          → Hash Tools
/#/encrypt-decrypt     → Encrypt/Decrypt
/#/encode-decode       → Encode/Decode
```

### Router Flow

```
User clicks menu
      ↓
URL hash changes (#/feature-name)
      ↓
Router detects hashchange event
      ↓
Router looks up feature loader
      ↓
Clear current content
      ↓
Load feature module dynamically
      ↓
Call feature.init(container)
      ↓
Update active menu item
```

### Router Implementation

```javascript
// src/core/router.js
export class Router {
  constructor() {
    this.routes = new Map();
    window.addEventListener('hashchange', () => this.handleRouteChange());
  }

  register(path, loadFunction) {
    this.routes.set(path, loadFunction);
  }

  async handleRouteChange() {
    const path = window.location.hash.slice(2);
    const loader = this.routes.get(path);
    if (loader) {
      await loader(this.contentContainer);
    }
  }
}
```

## 🧩 Feature Module Pattern

Each feature follows a **consistent structure**:

### Feature Structure

```
feature-name/
├── index.js    # Entry point, exports init()
├── logic.js    # Pure functions, business logic
└── ui.js       # UI components, DOM manipulation
```

### Feature Entry Point

```javascript
// src/features/feature-name/index.js
import { FeatureUI } from './ui.js';

export async function init(container) {
  const ui = new FeatureUI(container);
  ui.render();
}
```

### Logic Layer (Pure Functions)

```javascript
// src/features/password-generator/logic.js
export class PasswordGenerator {
  static generate(options) {
    // Pure function - no side effects
    // No DOM manipulation
    // No global state
    return password;
  }

  static calculateStrength(password, options) {
    // Pure function
    return { level, entropy };
  }
}
```

### UI Layer (DOM Manipulation)

```javascript
// src/features/password-generator/ui.js
export class PasswordGeneratorUI {
  constructor(container) {
    this.container = container;
  }

  render() {
    // Create DOM elements
    // Attach event listeners
    // Update UI
  }

  generatePassword() {
    // Call logic layer
    const password = PasswordGenerator.generate(this.options);
    // Update UI
    this.updateDisplay(password);
  }
}
```

### Feature Registration

```javascript
// src/core/app.js
const FEATURES = [
  {
    id: 'feature-name',           // URL path
    label: 'Feature Name',        // Menu label
    icon: '🎯',                   // Menu icon
    available: true,              // Is it ready?
    loader: async (container) => {
      const module = await import('../features/feature-name/index.js');
      return module.init(container);
    }
  }
];
```

## 🔒 Security Architecture

### Cryptographic Operations

All randomness uses **Web Crypto API**:

```javascript
// ❌ NEVER
Math.random() // Predictable, not cryptographically secure

// ✅ ALWAYS
crypto.getRandomValues(array) // Cryptographically secure
```

### Random Integer Generation

**Problem**: `crypto.getRandomValues()` provides random bytes, but we need integers in a range.

**Solution**: Unbiased random integer generation

```javascript
getRandomInt(min, max) {
  const range = max - min + 1;
  const bytesNeeded = Math.ceil(Math.log2(range) / 8);
  const maxValue = Math.pow(256, bytesNeeded);
  const threshold = maxValue - (maxValue % range);
  
  let randomValue;
  do {
    const randomBytes = this.getRandomBytes(bytesNeeded);
    randomValue = 0;
    for (let i = 0; i < bytesNeeded; i++) {
      randomValue = randomValue * 256 + randomBytes[i];
    }
  } while (randomValue >= threshold);
  
  return min + (randomValue % range);
}
```

**Why?** Ensures uniform distribution without modulo bias.

### Fisher-Yates Shuffle

**Purpose**: Shuffle password characters securely

```javascript
shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = this.getRandomInt(0, i);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
```

**Critical**: Uses `getRandomInt()` (crypto API), not `Math.random()`

### Password Strength Calculation

**Entropy Formula**:
```
Entropy = log₂(pool_size ^ length)
```

**Implementation**:
```javascript
calculateEntropy(poolSize, length) {
  return Math.log2(Math.pow(poolSize, length));
}
```

**Strength Levels**:
```javascript
if (entropy < 40)      return 'weak';
if (entropy < 60)      return 'medium';
if (entropy < 80)      return 'strong';
return 'very-strong';
```

### Content Security Policy

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self'; 
               style-src 'self' 'unsafe-inline'; 
               img-src 'self' data:;">
```

**Restrictions**:
- ✅ Scripts only from same origin
- ✅ No inline scripts (moved to external files)
- ⚠️ `'unsafe-inline'` for styles (CSS-in-HTML only)
- ✅ Images from same origin or data URIs

## 🎨 UI/UX Design

### CSS Architecture

**Variables-Based Theming**:
```css
:root {
  --color-primary: #6366f1;
  --color-bg-primary: #ffffff;
  --spacing-md: 1rem;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-bg-primary: #111827;
    /* Override other variables */
  }
}
```

**Benefits**:
- ✅ Centralized theme management
- ✅ Automatic dark mode
- ✅ Easy customization
- ✅ Consistent spacing/colors

### Responsive Design

**Mobile-First Approach**:
```css
/* Mobile (default) */
.container {
  width: 100%;
  padding: 1rem;
}

/* Desktop */
@media (min-width: 768px) {
  .container {
    max-width: 800px;
    padding: 2rem;
  }
}
```

### Accessibility

**Keyboard Navigation**:
- Tab order follows visual flow
- Focus indicators visible
- Skip to main content

**ARIA Labels**:
```html
<button aria-label="Copy password to clipboard">📋</button>
<div role="alert">Password copied!</div>
```

**Screen Reader Support**:
- Semantic HTML (`<main>`, `<nav>`, `<section>`)
- ARIA live regions for dynamic content
- Hidden decorative elements

**Reduced Motion**:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 🔌 Extension Points

### Adding a New Feature

**Step 1**: Create Feature Directory
```bash
mkdir -p src/features/your-feature
```

**Step 2**: Create Entry Point
```javascript
// src/features/your-feature/index.js
export async function init(container) {
  container.innerHTML = '<h1>Your Feature</h1>';
}
```

**Step 3**: Register in App
```javascript
// src/core/app.js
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

**That's it!** No changes to router, no changes to other features.

### Adding Shared Utilities

**Step 1**: Create Utility File
```javascript
// src/shared/my-utils.js
export const myUtils = {
  helperFunction() {
    // Implementation
  }
};
```

**Step 2**: Import Where Needed
```javascript
// src/features/my-feature/logic.js
import { myUtils } from '../../shared/my-utils.js';
```

### Customizing Styles

**Override CSS Variables**:
```css
/* src/styles/main.css */
:root {
  --color-primary: #your-color;
}
```

**Add Feature-Specific Styles**:
```css
/* Feature-specific styles */
.my-feature-container {
  /* Styles here */
}
```

## ⚡ Performance Considerations

### Lazy Loading

Features are **dynamically imported** only when accessed:

```javascript
loader: async (container) => {
  const module = await import('../features/hash-tools/index.js');
  return module.init(container);
}
```

**Benefits**:
- ✅ Faster initial load
- ✅ Smaller initial bundle
- ✅ Only load what's needed

### DOM Manipulation

**Efficient DOM Updates**:
```javascript
// ✅ Build DOM structure first, append once
const fragment = document.createDocumentFragment();
items.forEach(item => {
  fragment.appendChild(createItem(item));
});
container.appendChild(fragment);

// ❌ Multiple appends (slow)
items.forEach(item => {
  container.appendChild(createItem(item));
});
```

### CSS Performance

**Use CSS Classes for State Changes**:
```javascript
// ✅ Toggle classes
element.classList.add('active');

// ❌ Inline styles
element.style.backgroundColor = 'blue';
```

**Hardware-Accelerated Animations**:
```css
/* ✅ GPU-accelerated */
.animate {
  transform: translateX(100px);
  opacity: 0.5;
}

/* ❌ CPU-heavy */
.animate {
  left: 100px;
}
```

## 🧪 Testing Strategy

### Manual Testing

**Browser Compatibility**:
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari
- [ ] Mobile browsers

**Functionality Testing**:
- [ ] All features work
- [ ] Navigation works
- [ ] Copy to clipboard works
- [ ] Dark mode switches

**Accessibility Testing**:
- [ ] Keyboard navigation
- [ ] Screen reader (NVDA, JAWS, VoiceOver)
- [ ] Focus indicators visible
- [ ] ARIA labels present

### Future: Automated Testing

**Potential Tools**:
- Playwright for E2E testing
- Jest for unit testing
- axe-core for accessibility

## 📊 Metrics & Monitoring

### Performance Metrics

- **Initial Load**: < 1 second
- **Feature Load**: < 100ms
- **No Runtime Dependencies**: 0 KB
- **Total Size**: < 50 KB (uncompressed)

### Security Metrics

- **No Math.random()**: ✅
- **Web Crypto API**: ✅
- **CSP Compliant**: ✅
- **No External Dependencies**: ✅

## 🔮 Future Architecture Enhancements

### Potential Improvements

1. **Service Worker**
   - Offline caching
   - Progressive Web App (PWA)

2. **Web Components**
   - Reusable UI components
   - Shadow DOM encapsulation

3. **State Management**
   - Centralized state (if needed)
   - Event bus for feature communication

4. **TypeScript**
   - Type safety
   - Better IDE support
   - (Would require build step)

5. **Testing Framework**
   - Automated E2E tests
   - Unit tests for logic

## 📚 References

### Web Standards
- [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [ES6 Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)

### Security
- [OWASP Password Guidelines](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [Fisher-Yates Shuffle](https://en.wikipedia.org/wiki/Fisher%E2%80%93Yates_shuffle)
- [Cryptographically Secure PRNGs](https://en.wikipedia.org/wiki/Cryptographically_secure_pseudorandom_number_generator)

### Best Practices
- [WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- [Progressive Enhancement](https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement)
- [Mobile-First Design](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Responsive/Mobile_first)

---

**Last Updated**: December 24, 2025

For questions about architecture decisions, please open a GitHub issue.
