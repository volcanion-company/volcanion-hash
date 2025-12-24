/**
 * Simple Router for Feature Navigation
 * Manages navigation between different features/tools
 * Supports hash-based routing (#/feature-name)
 */

import { dom } from '../shared/dom.js';

export class Router {
  constructor() {
    this.routes = new Map();
    this.currentFeature = null;
    this.contentContainer = null;
    
    // Listen to hash changes
    window.addEventListener('hashchange', () => this.handleRouteChange());
  }

  /**
   * Register a feature with the router
   * @param {string} path - URL path (e.g., 'password-generator')
   * @param {Function} loadFunction - Function that loads the feature
   */
  register(path, loadFunction) {
    this.routes.set(path, loadFunction);
  }

  /**
   * Set the content container where features will be rendered
   * @param {HTMLElement} container
   */
  setContentContainer(container) {
    this.contentContainer = container;
  }

  /**
   * Navigate to a specific route
   * @param {string} path
   */
  navigate(path) {
    window.location.hash = `#/${path}`;
  }

  /**
   * Handle route changes
   */
  async handleRouteChange() {
    const hash = window.location.hash.slice(2) || 'password-generator'; // Remove '#/'
    
    if (!this.contentContainer) {
      console.error('Content container not set');
      return;
    }

    // Check if route exists
    const loadFunction = this.routes.get(hash);
    if (!loadFunction) {
      console.warn(`Route not found: ${hash}`);
      this.navigate('password-generator'); // Default fallback
      return;
    }

    // Clear current content
    dom.clearChildren(this.contentContainer);

    // Update active menu item
    this.updateActiveMenuItem(hash);

    // Load the feature
    try {
      await loadFunction(this.contentContainer);
      this.currentFeature = hash;
    } catch (error) {
      console.error(`Error loading feature ${hash}:`, error);
      this.contentContainer.innerHTML = `
        <div class="error-message">
          <h2>Error Loading Feature</h2>
          <p>Unable to load the requested feature. Please try again.</p>
        </div>
      `;
    }
  }

  /**
   * Update active state in menu
   * @param {string} currentPath
   */
  updateActiveMenuItem(currentPath) {
    const menuItems = dom.qsa('.menu-item');
    menuItems.forEach(item => {
      const itemPath = item.dataset.path;
      if (itemPath === currentPath) {
        item.classList.add('active');
        item.setAttribute('aria-current', 'page');
      } else {
        item.classList.remove('active');
        item.removeAttribute('aria-current');
      }
    });
  }

  /**
   * Initialize the router
   */
  init() {
    // Trigger initial route
    if (!window.location.hash) {
      this.navigate('password-generator');
    } else {
      this.handleRouteChange();
    }
  }
}
