# Contributing to Volcanion Hash

First off, thank you for considering contributing to Volcanion Hash! It's people like you that make this project a great tool for everyone.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Process](#development-process)
- [Coding Standards](#coding-standards)
- [Security Guidelines](#security-guidelines)
- [Pull Request Process](#pull-request-process)
- [Community](#community)

## 📜 Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards

**Positive behavior includes:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

**Unacceptable behavior includes:**
- Harassment, trolling, or discriminatory comments
- Public or private harassment
- Publishing others' private information
- Other conduct inappropriate in a professional setting

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome 61+, Firefox 60+, Safari 11+, Edge 79+)
- Text editor (VS Code recommended)
- Basic knowledge of HTML, CSS, and JavaScript
- Understanding of ES6 modules
- Familiarity with Web Crypto API (for security features)

### Development Setup

1. **Fork the Repository**
```bash
# Click "Fork" on GitHub
```

2. **Clone Your Fork**
```bash
git clone https://github.com/YOUR-USERNAME/volcanion-hash.git
cd volcanion-hash
```

3. **Create a Branch**
```bash
git checkout -b feature/your-feature-name
```

4. **Start Development**
```bash
# Option 1: Python
python -m http.server 8000

# Option 2: Node.js
npx http-server

# Open http://localhost:8000
```

5. **Make Changes**
- Edit files in your favorite editor
- Test in multiple browsers
- Check for console errors

## 🔄 Development Process

### Feature Development

1. **Check Existing Issues**
   - Look for related issues or feature requests
   - Comment on the issue to claim it

2. **Create an Issue** (if none exists)
   - Clearly describe the feature or bug
   - Include screenshots/examples if applicable
   - Wait for discussion and approval

3. **Develop Locally**
   - Follow the architecture patterns
   - Keep features modular and independent
   - Write clear, documented code

4. **Test Thoroughly**
   - Test in multiple browsers
   - Check mobile responsiveness
   - Verify keyboard navigation
   - Test with screen readers

5. **Submit Pull Request**
   - Reference the issue number
   - Provide clear description
   - Include screenshots if UI changes

## 🎨 Coding Standards

### JavaScript

#### General Guidelines
```javascript
// ✅ DO: Use const by default
const maxLength = 64;

// ✅ DO: Use let only when reassignment is needed
let password = '';

// ❌ DON'T: Use var
var count = 0; // Never do this

// ✅ DO: Use meaningful variable names
const passwordStrength = calculateStrength(password);

// ❌ DON'T: Use cryptic abbreviations
const ps = calc(pwd);
```

#### Functions
```javascript
// ✅ DO: Add JSDoc comments
/**
 * Generate a secure password
 * @param {Object} options - Password options
 * @param {number} options.length - Password length
 * @returns {string} - Generated password
 */
function generatePassword(options) {
  // Implementation
}

// ✅ DO: Use arrow functions for callbacks
const filtered = array.filter(item => item.active);

// ✅ DO: Use async/await
async function loadFeature() {
  try {
    const module = await import('./feature.js');
    return module.init();
  } catch (error) {
    console.error('Failed to load feature:', error);
  }
}
```

#### Modules
```javascript
// ✅ DO: Use ES6 modules
import { cryptoUtils } from './shared/crypto-utils.js';
export { generatePassword };

// ✅ DO: Use named exports
export function init(container) { }

// ✅ DO: Use default export only for main component
export default class PasswordGenerator { }
```

#### Error Handling
```javascript
// ✅ DO: Handle errors gracefully
try {
  const password = generatePassword(options);
} catch (error) {
  console.error('Password generation failed:', error);
  showErrorMessage('Failed to generate password');
}

// ✅ DO: Validate input
if (length < 8 || length > 64) {
  throw new Error('Password length must be between 8 and 64');
}
```

### CSS

#### Organization
```css
/* ✅ DO: Use CSS variables */
:root {
  --color-primary: #6366f1;
  --spacing-md: 1rem;
}

/* ✅ DO: Use meaningful class names */
.password-display-box { }
.strength-indicator { }

/* ❌ DON'T: Use cryptic class names */
.pd-box { }
.str-ind { }

/* ✅ DO: Group related styles */
/* ========================================
   Password Generator
   ======================================== */

/* ✅ DO: Use mobile-first approach */
.container {
  width: 100%;
}

@media (min-width: 768px) {
  .container {
    width: 800px;
  }
}
```

#### Naming Conventions
```css
/* ✅ DO: Use BEM-like naming for components */
.menu-item { }
.menu-item--active { }
.menu-item__icon { }

/* ✅ DO: Use semantic utility classes */
.hidden { }
.text-center { }
```

### HTML

```html
<!-- ✅ DO: Use semantic HTML -->
<main id="app-main">
  <section class="feature-container">
    <h1>Password Generator</h1>
  </section>
</main>

<!-- ✅ DO: Add ARIA labels -->
<button aria-label="Copy password to clipboard">
  📋
</button>

<!-- ✅ DO: Use meaningful IDs and classes -->
<div id="password-output" class="password-display">
</div>

<!-- ❌ DON'T: Use presentational class names -->
<div class="big-blue-box"></div>
```

## 🔒 Security Guidelines

### Critical Security Rules

#### 1. Never Use Math.random()
```javascript
// ❌ NEVER DO THIS for passwords
const randomIndex = Math.floor(Math.random() * array.length);

// ✅ ALWAYS use Web Crypto API
const randomIndex = cryptoUtils.getRandomInt(0, array.length - 1);
```

#### 2. Use Web Crypto API
```javascript
// ✅ DO: Use crypto.getRandomValues()
function getRandomBytes(length) {
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  return array;
}
```

#### 3. Validate All Input
```javascript
// ✅ DO: Validate and sanitize
function setPasswordLength(length) {
  const parsed = parseInt(length, 10);
  if (isNaN(parsed) || parsed < 8 || parsed > 64) {
    throw new Error('Invalid password length');
  }
  return parsed;
}
```

#### 4. No External Dependencies
```javascript
// ❌ DON'T: Add external libraries
import axios from 'axios'; // NO!

// ✅ DO: Use native APIs
fetch('/api/data')
  .then(response => response.json());
```

#### 5. Content Security Policy
```html
<!-- ✅ DO: Keep strict CSP -->
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self';">

<!-- ❌ DON'T: Use unsafe-inline -->
<meta http-equiv="Content-Security-Policy" 
      content="script-src 'self' 'unsafe-inline';"> <!-- BAD! -->
```

### Security Checklist

- [ ] No `Math.random()` for cryptographic operations
- [ ] Web Crypto API used for all random generation
- [ ] Input validation implemented
- [ ] No external dependencies added
- [ ] No inline scripts (CSP compliant)
- [ ] No sensitive data logged to console
- [ ] No data sent to external servers
- [ ] Error messages don't leak sensitive info

## 🔀 Pull Request Process

### Before Submitting

1. **Code Quality**
   - [ ] Code follows the style guidelines
   - [ ] No console.log() statements (use console.error() for errors)
   - [ ] JSDoc comments added to functions
   - [ ] No commented-out code

2. **Testing**
   - [ ] Feature works in Chrome
   - [ ] Feature works in Firefox
   - [ ] Feature works in Safari
   - [ ] Mobile responsive
   - [ ] Keyboard accessible
   - [ ] No console errors

3. **Documentation**
   - [ ] Comments explain complex logic
   - [ ] README updated if needed
   - [ ] Security decisions documented

### Pull Request Template

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issue
Closes #(issue number)

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing Done
- [ ] Tested in Chrome
- [ ] Tested in Firefox
- [ ] Tested on mobile
- [ ] Keyboard navigation tested

## Screenshots (if applicable)
Add screenshots here

## Security Considerations
Describe any security-related decisions

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have commented complex code
- [ ] My changes generate no new warnings
- [ ] I have tested in multiple browsers
```

### Review Process

1. **Automated Checks**
   - No automated tests (static site)
   - Manual review by maintainers

2. **Code Review**
   - At least one maintainer approval required
   - Address all review comments
   - Make requested changes

3. **Merge**
   - Squash and merge (preferred)
   - Clear commit message
   - Delete branch after merge

## 🎯 Feature Request Guidelines

### Good Feature Requests Include:

1. **Clear Use Case**
   - What problem does it solve?
   - Who benefits from this feature?

2. **Implementation Ideas**
   - How would it work?
   - What would the UI look like?

3. **Security Considerations**
   - Any security implications?
   - Does it require Web Crypto API?

4. **Mockups/Examples**
   - Screenshots or drawings
   - Similar features in other apps

### Example Feature Request

```markdown
## Feature: Password History

### Problem
Users often regenerate passwords and want to see previous ones

### Solution
Add a local history feature that stores last 10 passwords in sessionStorage

### Security
- Store in sessionStorage (cleared on tab close)
- Never persist to localStorage
- Clear button to wipe history
- Disclaimer about not saving sensitive passwords

### UI Mockup
[Attach image]

### Alternatives Considered
- localStorage (rejected - security concern)
- No history (current state)
```

## 🐛 Bug Report Guidelines

### Bug Report Template

```markdown
## Bug Description
Clear description of the bug

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Screenshots
Add screenshots

## Environment
- Browser: [e.g., Chrome 96]
- OS: [e.g., Windows 11]
- Device: [e.g., Desktop, iPhone 12]

## Console Errors
```
Paste console errors here
```

## Additional Context
Any other relevant information
```

## 📚 Documentation Contributions

We love documentation improvements!

### Areas for Documentation
- Code comments
- README improvements
- Tutorial creation
- Architecture documentation
- Security best practices

### Documentation Style
- Clear and concise
- Include code examples
- Use proper markdown formatting
- Add diagrams where helpful

## 🔐 Security

### Reporting Security Vulnerabilities

**DO NOT** open a public issue for security vulnerabilities.

Instead:
1. Email: security@volcanion-company.example (replace with actual)
2. Include detailed description
3. Include steps to reproduce
4. Wait for response before disclosure

### Security Response Timeline
- **24 hours**: Initial response
- **7 days**: Vulnerability assessment
- **30 days**: Fix and disclosure

## 🌟 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Credited in release notes
- Mentioned in documentation

## 💬 Community

### Communication Channels
- **GitHub Issues**: Bug reports and features
- **GitHub Discussions**: Questions and ideas
- **Pull Requests**: Code contributions

### Getting Help
- Check existing documentation
- Search closed issues
- Ask in GitHub Discussions
- Be patient and respectful

## 📝 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to Volcanion Hash! 🙏**

Together, we're making cryptography accessible and secure for everyone.
