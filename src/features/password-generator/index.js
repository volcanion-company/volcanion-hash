/**
 * Password Generator Feature Entry Point
 * Exports initialization function for the router
 */

import { PasswordGeneratorUI } from './ui.js';

/**
 * Initialize the password generator feature
 * @param {HTMLElement} container - Container element to render into
 */
export async function init(container) {
  const ui = new PasswordGeneratorUI(container);
  ui.render();
}
