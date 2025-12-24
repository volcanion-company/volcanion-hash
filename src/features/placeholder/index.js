/**
 * Placeholder Feature
 * Used for "Coming Soon" features
 * Shows a placeholder message with feature information
 */

import { dom } from '../../shared/dom.js';

/**
 * Initialize placeholder feature
 * @param {HTMLElement} container
 * @param {string} featureName
 */
export async function init(container, featureName = 'Feature') {
  const wrapper = dom.createElement('div', { className: 'feature-container placeholder-feature' });

  const icon = dom.createElement('div', { className: 'placeholder-icon' }, '🚧');
  
  const title = dom.createElement('h1', { className: 'placeholder-title' }, featureName);
  
  const message = dom.createElement('p', { className: 'placeholder-message' }, 
    'This feature is coming soon! We\'re working hard to bring you more cryptography tools.');

  const features = dom.createElement('div', { className: 'placeholder-features' });
  
  let featureList = [];
  
  // Customize features based on feature name
  if (featureName === 'Hash Tools') {
    featureList = [
      'MD5, SHA-1, SHA-256, SHA-512 hashing',
      'File hash verification',
      'HMAC generation',
      'Hash comparison tools'
    ];
  } else if (featureName === 'Encrypt / Decrypt') {
    featureList = [
      'AES encryption/decryption',
      'RSA encryption/decryption',
      'File encryption',
      'Secure key generation'
    ];
  } else if (featureName === 'Encode / Decode') {
    featureList = [
      'Base64 encoding/decoding',
      'URL encoding/decoding',
      'Hex encoding/decoding',
      'Unicode conversion'
    ];
  }

  if (featureList.length > 0) {
    const listTitle = dom.createElement('h3', {}, 'Planned Features:');
    const ul = dom.createElement('ul', { className: 'placeholder-list' });
    
    featureList.forEach(item => {
      const li = dom.createElement('li', {}, item);
      ul.appendChild(li);
    });

    features.appendChild(listTitle);
    features.appendChild(ul);
  }

  wrapper.appendChild(icon);
  wrapper.appendChild(title);
  wrapper.appendChild(message);
  wrapper.appendChild(features);

  container.appendChild(wrapper);
}
