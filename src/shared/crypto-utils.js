/**
 * Cryptography Utility Functions
 * Uses Web Crypto API for secure random number generation
 * SECURITY: Never use Math.random() for cryptographic purposes
 */

export const cryptoUtils = {
  /**
   * Generate cryptographically secure random values
   * Uses crypto.getRandomValues() from Web Crypto API
   * @param {number} length - Number of random bytes needed
   * @returns {Uint8Array}
   */
  getRandomBytes(length) {
    const array = new Uint8Array(length);
    crypto.getRandomValues(array);
    return array;
  },

  /**
   * Generate a random integer between min and max (inclusive)
   * SECURITY: Uses crypto.getRandomValues() for unbiased randomness
   * @param {number} min
   * @param {number} max
   * @returns {number}
   */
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
  },

  /**
   * Pick a random element from an array using secure randomness
   * @param {Array} array
   * @returns {*}
   */
  getRandomElement(array) {
    if (!array || array.length === 0) {
      throw new Error('Array must not be empty');
    }
    const index = this.getRandomInt(0, array.length - 1);
    return array[index];
  },

  /**
   * Shuffle an array using Fisher-Yates algorithm with secure randomness
   * SECURITY: Uses crypto.getRandomValues() instead of Math.random()
   * @param {Array} array
   * @returns {Array} - New shuffled array
   */
  shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = this.getRandomInt(0, i);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  },

  /**
   * Calculate password entropy in bits
   * Entropy = log2(possible_characters^length)
   * @param {number} poolSize - Number of possible characters
   * @param {number} length - Password length
   * @returns {number} - Entropy in bits
   */
  calculateEntropy(poolSize, length) {
    if (poolSize <= 0 || length <= 0) return 0;
    return Math.log2(Math.pow(poolSize, length));
  }
};
