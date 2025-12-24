/**
 * DOM Utility Functions
 * Provides helper methods for DOM manipulation and element creation
 */

export const dom = {
  /**
   * Create an element with optional attributes and children
   * @param {string} tag - HTML tag name
   * @param {object} attrs - Attributes object
   * @param {Array|string} children - Child elements or text
   * @returns {HTMLElement}
   */
  createElement(tag, attrs = {}, children = []) {
    const element = document.createElement(tag);
    
    // Set attributes
    Object.entries(attrs).forEach(([key, value]) => {
      if (key === 'className') {
        element.className = value;
      } else if (key === 'dataset') {
        Object.entries(value).forEach(([dataKey, dataValue]) => {
          element.dataset[dataKey] = dataValue;
        });
      } else if (key.startsWith('on') && typeof value === 'function') {
        element.addEventListener(key.substring(2).toLowerCase(), value);
      } else {
        element.setAttribute(key, value);
      }
    });
    
    // Append children
    if (typeof children === 'string') {
      element.textContent = children;
    } else if (Array.isArray(children)) {
      children.forEach(child => {
        if (typeof child === 'string') {
          element.appendChild(document.createTextNode(child));
        } else if (child instanceof HTMLElement) {
          element.appendChild(child);
        }
      });
    }
    
    return element;
  },

  /**
   * Query selector wrapper
   * @param {string} selector
   * @param {HTMLElement} parent
   * @returns {HTMLElement|null}
   */
  qs(selector, parent = document) {
    return parent.querySelector(selector);
  },

  /**
   * Query selector all wrapper
   * @param {string} selector
   * @param {HTMLElement} parent
   * @returns {NodeList}
   */
  qsa(selector, parent = document) {
    return parent.querySelectorAll(selector);
  },

  /**
   * Clear all children from an element
   * @param {HTMLElement} element
   */
  clearChildren(element) {
    while (element.firstChild) {
      element.removeChild(element.firstChild);
    }
  },

  /**
   * Show element by removing hidden class
   * @param {HTMLElement} element
   */
  show(element) {
    element.classList.remove('hidden');
    element.removeAttribute('hidden');
  },

  /**
   * Hide element by adding hidden class
   * @param {HTMLElement} element
   */
  hide(element) {
    element.classList.add('hidden');
    element.setAttribute('hidden', '');
  },

  /**
   * Toggle element visibility
   * @param {HTMLElement} element
   */
  toggle(element) {
    element.classList.toggle('hidden');
    if (element.classList.contains('hidden')) {
      element.setAttribute('hidden', '');
    } else {
      element.removeAttribute('hidden');
    }
  }
};
