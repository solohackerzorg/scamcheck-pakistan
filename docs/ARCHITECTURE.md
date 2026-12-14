# Architecture

The browser loads `index.html`, `styles.css`, `app.js` and `src/analyzer.js`.
The analyzer is plain JavaScript with no build step, so the same code runs in the browser and in Node tests.
Screenshot OCR is loaded only when a user uploads an image. Message text is analysed locally in the browser and is not sent to a server by this version.
