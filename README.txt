Online Registration / Application - README

Contents:
  - index.html       : The main form (client + AJAX to PHP)
  - styles.css       : Styling/CSS
  - script.js        : JavaScript (jQuery) handling AJAX and client-side preview
  - submit.php       : PHP endpoint that validates and returns formatted HTML
  - submissions.csv  : (not included) optional file you can enable in PHP to store CSV

Hosting notes:
  - This project requires a PHP-capable server to use the server-side submission (submit.php).
  - Netlify (static hosting) does NOT run PHP. If you plan to host on Netlify, use the client-side preview only:
      * Upload the files except submit.php; index.html will still work and "Show (client-side preview)" will display the formatted result.
      * Or convert the PHP to a serverless function (Netlify Functions) or use a platform that supports PHP (e.g., Render, A2 Hosting, shared LAMP hosting, DigitalOcean droplet, etc.)
  - If you host on a PHP server, ensure styles.css and script.js are accessible alongside submit.php.

How to use:
  1. Extract the ZIP to your web server root (for PHP hosting) or to a static host (client-only preview).
  2. Open index.html in the browser.
  3. Fill the form. Click:
      - 'Submit (server)' to POST to submit.php (requires PHP hosting).
      - 'Show (client-side preview)' to display formatted result without server.
  4. On server success the page will show a print button to print/save a PDF.

Security note:
  - This is a demonstration. For production:
      * Implement CSRF protection, stronger validation, and authentication if needed.
      * Use HTTPS.
      * Sanitize and/or parameterize any storage backend.

