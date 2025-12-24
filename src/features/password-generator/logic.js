/**
 * Password Generator - Core Logic
 * Generates cryptographically secure passwords
 * SECURITY: Uses Web Crypto API (crypto.getRandomValues)
 */

import { cryptoUtils } from '../../shared/crypto-utils.js';

// Character sets for password generation
const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  special: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

// Ambiguous characters that can be easily confused
const AMBIGUOUS_CHARS = 'O0o1lI|`';

export class PasswordGenerator {
  /**
   * Generate a password based on provided options
   * @param {Object} options - Password generation options
   * @returns {string} - Generated password
   */
  static generate(options) {
    const {
      length = 16,
      includeUppercase = true,
      includeLowercase = true,
      includeNumbers = true,
      includeSpecial = true,
      excludeAmbiguous = false
    } = options;

    // Validate length
    if (length < 8 || length > 64) {
      throw new Error('Password length must be between 8 and 64 characters');
    }

    // Build character pool
    let charPool = this.buildCharacterPool({
      includeUppercase,
      includeLowercase,
      includeNumbers,
      includeSpecial,
      excludeAmbiguous
    });

    if (charPool.length === 0) {
      throw new Error('At least one character type must be selected');
    }

    // Generate password ensuring at least one character from each selected type
    let password = '';
    const requiredChars = [];

    // Add at least one character from each selected type
    if (includeUppercase) {
      const chars = this.filterAmbiguous(CHAR_SETS.uppercase, excludeAmbiguous);
      if (chars.length > 0) {
        requiredChars.push(cryptoUtils.getRandomElement(chars.split('')));
      }
    }
    if (includeLowercase) {
      const chars = this.filterAmbiguous(CHAR_SETS.lowercase, excludeAmbiguous);
      if (chars.length > 0) {
        requiredChars.push(cryptoUtils.getRandomElement(chars.split('')));
      }
    }
    if (includeNumbers) {
      const chars = this.filterAmbiguous(CHAR_SETS.numbers, excludeAmbiguous);
      if (chars.length > 0) {
        requiredChars.push(cryptoUtils.getRandomElement(chars.split('')));
      }
    }
    if (includeSpecial) {
      const chars = this.filterAmbiguous(CHAR_SETS.special, excludeAmbiguous);
      if (chars.length > 0) {
        requiredChars.push(cryptoUtils.getRandomElement(chars.split('')));
      }
    }

    // Fill remaining length with random characters from pool
    const remainingLength = length - requiredChars.length;
    const charPoolArray = charPool.split('');
    
    for (let i = 0; i < remainingLength; i++) {
      password += cryptoUtils.getRandomElement(charPoolArray);
    }

    // Add required characters and shuffle
    // SECURITY: Use cryptographically secure shuffle
    const passwordArray = password.split('').concat(requiredChars);
    const shuffled = cryptoUtils.shuffleArray(passwordArray);
    
    return shuffled.join('');
  }

  /**
   * Build character pool based on selected options
   * @param {Object} options
   * @returns {string}
   */
  static buildCharacterPool(options) {
    const {
      includeUppercase,
      includeLowercase,
      includeNumbers,
      includeSpecial,
      excludeAmbiguous
    } = options;

    let pool = '';

    if (includeUppercase) {
      pool += this.filterAmbiguous(CHAR_SETS.uppercase, excludeAmbiguous);
    }
    if (includeLowercase) {
      pool += this.filterAmbiguous(CHAR_SETS.lowercase, excludeAmbiguous);
    }
    if (includeNumbers) {
      pool += this.filterAmbiguous(CHAR_SETS.numbers, excludeAmbiguous);
    }
    if (includeSpecial) {
      pool += this.filterAmbiguous(CHAR_SETS.special, excludeAmbiguous);
    }

    return pool;
  }

  /**
   * Filter out ambiguous characters if requested
   * @param {string} charSet
   * @param {boolean} excludeAmbiguous
   * @returns {string}
   */
  static filterAmbiguous(charSet, excludeAmbiguous) {
    if (!excludeAmbiguous) {
      return charSet;
    }
    return charSet.split('').filter(char => !AMBIGUOUS_CHARS.includes(char)).join('');
  }

  /**
   * Calculate password strength
   * Returns strength level and entropy
   * @param {string} password
   * @param {Object} options - Options used to generate the password
   * @returns {Object} - { level: string, entropy: number, poolSize: number }
   */
  static calculateStrength(password, options) {
    const poolSize = this.buildCharacterPool(options).length;
    const entropy = cryptoUtils.calculateEntropy(poolSize, password.length);

    let level;
    if (entropy < 40) {
      level = 'weak';
    } else if (entropy < 60) {
      level = 'medium';
    } else if (entropy < 80) {
      level = 'strong';
    } else {
      level = 'very-strong';
    }

    return { level, entropy: Math.round(entropy), poolSize };
  }

  /**
   * Get strength description for display
   * @param {string} level
   * @returns {string}
   */
  static getStrengthDescription(level) {
    const descriptions = {
      'weak': 'Weak - Consider using more characters or character types',
      'medium': 'Medium - Good, but could be stronger',
      'strong': 'Strong - Secure password',
      'very-strong': 'Very Strong - Excellent password'
    };
    return descriptions[level] || '';
  }
}
