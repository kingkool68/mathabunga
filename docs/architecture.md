# Architecture

## Target Architecture

- **100% Static Client-Side PWA:** Retire the existing PHP + Twig layer completely so the app is purely static HTML, CSS, and vanilla JavaScript, installable and runnable offline via Web App Manifest + Service Worker.
- **Build Tooling:** Keep a lightweight dev build step for SCSS and JS bundling (e.g., Sass + esbuild / existing Gulp scripts, simplified as needed). No frontend frameworks.
- **Components:** Native Web Components for encapsulated UI pieces (e.g., `<mathabunga-problem>`, `<mathabunga-worksheet>`, flash card deck, custom number pad, mascot stage).
- **Privacy / Zero Backend:** No user data is sent to a Mathabunga server.

## Voice & Pure Audio Strategy

- **Recognition:** Use the browser's built-in Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) for spoken answers, paired with `speechSynthesis` for reading problems aloud.
  - Because browser speech APIs may rely on vendor services (Google/Apple) and require connectivity (and lack Firefox support), voice mode degrades gracefully with clear status/fallback to keyboard or on-screen numpad when offline or unsupported.
  - Include number-word and homophone normalization (e.g., `"for"` → `4`, `"to"`/`"too"` → `2`, `"ate"` → `8`).
- **Driving / Hands-Free UX:** Target a **screen-awake** phone (e.g., dash mount or cupholder) using the **Screen Wake Lock API**, with an auto-restarting listening loop and echo prevention (pausing recognition while `speechSynthesis` is speaking).

## Local Persistence

- Store user preferences, optional local kid profiles, session history, and per-fact stats locally using `IndexedDB` (with `localStorage` for lightweight settings/active profile).

## Migration from Current Prototype

`app/public/` currently contains an earlier prototype using PHP + Twig (`index.php`, `class-mathabunga.php`, `class-twig.php`, `twig/`) alongside Gulp/SCSS and early Web Component scripts (`assets/js/mathabunga-problem.src.js`, `assets/js/mathabunga-worksheet.src.js`).

Phase 1 will retire the PHP/Twig files and migrate to a static `index.html` entry point with Service Worker caching.
