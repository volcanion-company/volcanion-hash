/**
 * Application Initialization Script
 * Bootstrap code for initializing the Volcanion Hash application
 */

import { App } from './core/app.js';

// Check for Web Crypto API support
if (!window.crypto || !window.crypto.getRandomValues) {
  console.error('Web Crypto API not supported in this browser');
  alert('Your browser does not support the Web Crypto API, which is required for secure password generation. Please use a modern browser.');
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init().catch(error => {
    console.error('Failed to initialize application:', error);
    
    // Display error to user
    const content = document.getElementById('app-content');
    if (content) {
      content.innerHTML = `
        <div class="error-message">
          <h2>⚠️ Application Error</h2>
          <p>Failed to load the application. Please refresh the page or check the console for details.</p>
        </div>
      `;
    }
  });
});
