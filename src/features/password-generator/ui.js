/**
 * Password Generator - UI Components
 * Handles all UI rendering and user interactions
 */

import { dom } from '../../shared/dom.js';
import { PasswordGenerator } from './logic.js';

export class PasswordGeneratorUI {
  constructor(container) {
    this.container = container;
    this.currentPassword = '';
    this.currentOptions = this.getDefaultOptions();
  }

  /**
   * Get default password generation options
   * @returns {Object}
   */
  getDefaultOptions() {
    return {
      length: 16,
      includeUppercase: true,
      includeLowercase: true,
      includeNumbers: true,
      includeSpecial: true,
      excludeAmbiguous: false
    };
  }

  /**
   * Render the password generator UI
   */
  render() {
    const wrapper = dom.createElement('div', { className: 'feature-container password-generator' });

    // Header
    const header = dom.createElement('div', { className: 'feature-header' }, [
      dom.createElement('h1', {}, '🔐 Password Generator'),
      dom.createElement('p', { className: 'feature-description' }, 
        'Generate strong, cryptographically secure passwords')
    ]);

    // Password display section
    const displaySection = this.createDisplaySection();

    // Controls section
    const controlsSection = this.createControlsSection();

    // Strength indicator section
    const strengthSection = this.createStrengthSection();

    wrapper.appendChild(header);
    wrapper.appendChild(displaySection);
    wrapper.appendChild(controlsSection);
    wrapper.appendChild(strengthSection);

    this.container.appendChild(wrapper);

    // Generate initial password
    this.generatePassword();
  }

  /**
   * Create password display section
   * @returns {HTMLElement}
   */
  createDisplaySection() {
    const section = dom.createElement('div', { className: 'password-display-section' });

    const displayBox = dom.createElement('div', { className: 'password-display-box' });
    
    const passwordDisplay = dom.createElement('div', {
      className: 'password-output',
      id: 'password-output',
      role: 'textbox',
      'aria-label': 'Generated password',
      'aria-readonly': 'true'
    }, 'Click generate to create a password');

    const buttonGroup = dom.createElement('div', { className: 'password-actions' });

    const copyButton = dom.createElement('button', {
      className: 'btn btn-icon',
      type: 'button',
      'aria-label': 'Copy password to clipboard',
      title: 'Copy to clipboard',
      onClick: () => this.copyToClipboard()
    }, '📋');

    const regenerateButton = dom.createElement('button', {
      className: 'btn btn-icon',
      type: 'button',
      'aria-label': 'Regenerate password',
      title: 'Regenerate',
      onClick: () => this.generatePassword()
    }, '🔄');

    buttonGroup.appendChild(copyButton);
    buttonGroup.appendChild(regenerateButton);

    displayBox.appendChild(passwordDisplay);
    displayBox.appendChild(buttonGroup);
    section.appendChild(displayBox);

    return section;
  }

  /**
   * Create controls section
   * @returns {HTMLElement}
   */
  createControlsSection() {
    const section = dom.createElement('div', { className: 'password-controls-section' });

    // Length control
    const lengthControl = this.createLengthControl();
    section.appendChild(lengthControl);

    // Character type checkboxes
    const checkboxGroup = dom.createElement('div', { className: 'checkbox-group' });

    const checkboxes = [
      { id: 'uppercase', label: 'Uppercase (A-Z)', checked: true },
      { id: 'lowercase', label: 'Lowercase (a-z)', checked: true },
      { id: 'numbers', label: 'Numbers (0-9)', checked: true },
      { id: 'special', label: 'Special Characters (!@#$%^&*)', checked: true },
      { id: 'excludeAmbiguous', label: 'Exclude Ambiguous (O, 0, l, I, 1)', checked: false }
    ];

    checkboxes.forEach(checkbox => {
      const wrapper = this.createCheckbox(checkbox);
      checkboxGroup.appendChild(wrapper);
    });

    section.appendChild(checkboxGroup);

    // Generate button
    const generateButton = dom.createElement('button', {
      className: 'btn btn-primary btn-large',
      type: 'button',
      onClick: () => this.generatePassword()
    }, '✨ Generate Password');

    section.appendChild(generateButton);

    return section;
  }

  /**
   * Create length slider control
   * @returns {HTMLElement}
   */
  createLengthControl() {
    const wrapper = dom.createElement('div', { className: 'control-group' });

    const labelRow = dom.createElement('div', { className: 'control-label-row' });
    
    const label = dom.createElement('label', { 
      for: 'length-slider',
      className: 'control-label'
    }, 'Password Length');

    const lengthValue = dom.createElement('span', {
      id: 'length-value',
      className: 'length-value'
    }, '16');

    labelRow.appendChild(label);
    labelRow.appendChild(lengthValue);

    const slider = dom.createElement('input', {
      type: 'range',
      id: 'length-slider',
      className: 'slider',
      min: '8',
      max: '64',
      value: '16',
      'aria-label': 'Password length',
      onInput: (e) => {
        lengthValue.textContent = e.target.value;
        this.currentOptions.length = parseInt(e.target.value);
      }
    });

    wrapper.appendChild(labelRow);
    wrapper.appendChild(slider);

    return wrapper;
  }

  /**
   * Create checkbox control
   * @param {Object} config
   * @returns {HTMLElement}
   */
  createCheckbox(config) {
    const wrapper = dom.createElement('div', { className: 'checkbox-wrapper' });

    const checkbox = dom.createElement('input', {
      type: 'checkbox',
      id: `checkbox-${config.id}`,
      className: 'checkbox',
      checked: config.checked,
      onChange: (e) => {
        const optionKey = this.getOptionKey(config.id);
        this.currentOptions[optionKey] = e.target.checked;
      }
    });

    const label = dom.createElement('label', {
      for: `checkbox-${config.id}`,
      className: 'checkbox-label'
    }, config.label);

    wrapper.appendChild(checkbox);
    wrapper.appendChild(label);

    return wrapper;
  }

  /**
   * Map checkbox ID to option key
   * @param {string} id
   * @returns {string}
   */
  getOptionKey(id) {
    const mapping = {
      'uppercase': 'includeUppercase',
      'lowercase': 'includeLowercase',
      'numbers': 'includeNumbers',
      'special': 'includeSpecial',
      'excludeAmbiguous': 'excludeAmbiguous'
    };
    return mapping[id];
  }

  /**
   * Create strength indicator section
   * @returns {HTMLElement}
   */
  createStrengthSection() {
    const section = dom.createElement('div', { className: 'strength-section hidden' });

    const label = dom.createElement('div', { className: 'strength-label' }, 'Password Strength');

    const strengthBar = dom.createElement('div', { className: 'strength-bar' }, [
      dom.createElement('div', { 
        id: 'strength-fill',
        className: 'strength-fill' 
      })
    ]);

    const strengthInfo = dom.createElement('div', { className: 'strength-info' });
    
    const strengthText = dom.createElement('div', {
      id: 'strength-text',
      className: 'strength-text'
    });

    const entropyText = dom.createElement('div', {
      id: 'entropy-text',
      className: 'entropy-text'
    });

    strengthInfo.appendChild(strengthText);
    strengthInfo.appendChild(entropyText);

    section.appendChild(label);
    section.appendChild(strengthBar);
    section.appendChild(strengthInfo);

    return section;
  }

  /**
   * Generate a new password
   */
  generatePassword() {
    try {
      // Validate at least one character type is selected
      const { includeUppercase, includeLowercase, includeNumbers, includeSpecial } = this.currentOptions;
      if (!includeUppercase && !includeLowercase && !includeNumbers && !includeSpecial) {
        this.showError('Please select at least one character type');
        return;
      }

      // Generate password
      const password = PasswordGenerator.generate(this.currentOptions);
      this.currentPassword = password;

      // Update display
      const passwordOutput = dom.qs('#password-output');
      passwordOutput.textContent = password;
      passwordOutput.classList.add('generated');

      // Add generation animation
      passwordOutput.classList.remove('regenerate-animation');
      setTimeout(() => {
        passwordOutput.classList.add('regenerate-animation');
      }, 10);

      // Update strength indicator
      this.updateStrengthIndicator(password);

      // Show strength section
      const strengthSection = dom.qs('.strength-section');
      dom.show(strengthSection);

    } catch (error) {
      this.showError(error.message);
    }
  }

  /**
   * Update strength indicator
   * @param {string} password
   */
  updateStrengthIndicator(password) {
    const strength = PasswordGenerator.calculateStrength(password, this.currentOptions);
    
    const strengthFill = dom.qs('#strength-fill');
    const strengthText = dom.qs('#strength-text');
    const entropyText = dom.qs('#entropy-text');

    // Update bar
    strengthFill.className = 'strength-fill';
    strengthFill.classList.add(`strength-${strength.level}`);

    const widthMap = {
      'weak': '25%',
      'medium': '50%',
      'strong': '75%',
      'very-strong': '100%'
    };
    strengthFill.style.width = widthMap[strength.level];

    // Update text
    const levelText = strength.level.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
    
    strengthText.textContent = `${levelText} - ${PasswordGenerator.getStrengthDescription(strength.level)}`;
    
    entropyText.innerHTML = `
      <strong>Entropy:</strong> ${strength.entropy} bits | 
      <strong>Character Pool:</strong> ${strength.poolSize} characters
      <span class="tooltip-icon" title="Entropy measures password randomness. Higher is better. 60+ bits is considered strong.">ℹ️</span>
    `;
  }

  /**
   * Copy password to clipboard
   */
  async copyToClipboard() {
    if (!this.currentPassword) {
      this.showError('No password to copy. Generate one first.');
      return;
    }

    try {
      await navigator.clipboard.writeText(this.currentPassword);
      this.showSuccess('Password copied to clipboard!');
    } catch (error) {
      // Fallback for older browsers
      this.fallbackCopyToClipboard(this.currentPassword);
    }
  }

  /**
   * Fallback copy method for older browsers
   * @param {string} text
   */
  fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
      document.execCommand('copy');
      this.showSuccess('Password copied to clipboard!');
    } catch (error) {
      this.showError('Failed to copy password');
    }
    
    document.body.removeChild(textArea);
  }

  /**
   * Show success message
   * @param {string} message
   */
  showSuccess(message) {
    this.showToast(message, 'success');
  }

  /**
   * Show error message
   * @param {string} message
   */
  showError(message) {
    this.showToast(message, 'error');
  }

  /**
   * Show toast notification
   * @param {string} message
   * @param {string} type
   */
  showToast(message, type = 'info') {
    // Remove existing toasts
    const existingToast = dom.qs('.toast');
    if (existingToast) {
      existingToast.remove();
    }

    const toast = dom.createElement('div', {
      className: `toast toast-${type}`,
      role: 'alert'
    }, message);

    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    // Remove after 3 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3000);
  }
}
