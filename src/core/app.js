/**
 * Core Application Bootstrap
 * Initializes the application, menu, and routing system
 * EXTENSION POINT: Add new features to the FEATURES array
 */

import { Router } from './router.js';
import { dom } from '../shared/dom.js';

/**
 * Feature Configuration
 * EXTENSION POINT: Add new features here to automatically integrate them
 * Each feature must have:
 * - id: unique identifier (used in URL)
 * - label: display name in menu
 * - icon: emoji or icon character
 * - loader: async function that imports and initializes the feature
 * - available: whether the feature is ready (false = "Coming soon")
 */
const FEATURES = [
  {
    id: 'password-generator',
    label: 'Password Generator',
    icon: '🔐',
    available: true,
    loader: async (container) => {
      const module = await import('../features/password-generator/index.js');
      return module.init(container);
    }
  },
  {
    id: 'hash-tools',
    label: 'Hash Tools',
    icon: '#️⃣',
    available: false,
    loader: async (container) => {
      const module = await import('../features/placeholder/index.js');
      return module.init(container, 'Hash Tools');
    }
  },
  {
    id: 'encrypt-decrypt',
    label: 'Encrypt / Decrypt',
    icon: '🔒',
    available: false,
    loader: async (container) => {
      const module = await import('../features/placeholder/index.js');
      return module.init(container, 'Encrypt / Decrypt');
    }
  },
  {
    id: 'encode-decode',
    label: 'Encode / Decode',
    icon: '📝',
    available: false,
    loader: async (container) => {
      const module = await import('../features/placeholder/index.js');
      return module.init(container, 'Encode / Decode');
    }
  }
];

export class App {
  constructor() {
    this.router = new Router();
  }

  /**
   * Initialize the application
   */
  async init() {
    // Register all features with the router
    FEATURES.forEach(feature => {
      this.router.register(feature.id, feature.loader);
    });

    // Create menu
    this.createMenu();

    // Set up content container
    const contentContainer = dom.qs('#app-content');
    this.router.setContentContainer(contentContainer);

    // Initialize router
    this.router.init();
  }

  /**
   * Create the navigation menu from feature configuration
   * ARCHITECTURE: Menu is data-driven - no hardcoded menu items
   */
  createMenu() {
    const menuContainer = dom.qs('#app-menu');
    if (!menuContainer) {
      console.error('Menu container not found');
      return;
    }

    const menuList = dom.createElement('ul', { className: 'menu-list' });

    FEATURES.forEach(feature => {
      const listItem = dom.createElement('li', {});
      
      const button = dom.createElement('button', {
        className: `menu-item ${!feature.available ? 'disabled' : ''}`,
        type: 'button',
        'aria-label': feature.label,
        dataset: { path: feature.id },
        onClick: (e) => {
          if (feature.available) {
            this.router.navigate(feature.id);
          }
        }
      });

      const icon = dom.createElement('span', { 
        className: 'menu-icon',
        'aria-hidden': 'true'
      }, feature.icon);
      
      const label = dom.createElement('span', { 
        className: 'menu-label' 
      }, feature.label);

      if (!feature.available) {
        const comingSoon = dom.createElement('span', { 
          className: 'coming-soon' 
        }, 'Soon');
        button.appendChild(icon);
        button.appendChild(label);
        button.appendChild(comingSoon);
        button.setAttribute('disabled', '');
      } else {
        button.appendChild(icon);
        button.appendChild(label);
      }

      listItem.appendChild(button);
      menuList.appendChild(listItem);
    });

    menuContainer.appendChild(menuList);
  }
}
