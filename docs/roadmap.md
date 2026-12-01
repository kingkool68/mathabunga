# Roadmap

## Phase 1: Static PWA Shell, Math Engine & Printable Worksheets
- Retire PHP + Twig prototype; establish static `index.html` entry point, Web App Manifest, and Service Worker offline caching
- Build the core client-side math generator (all 4 operations, mixed ops, factor/quotient division bounds, non-negative subtraction default + negative toggle, smart duplicate avoidance)
- Build the printable worksheet Web Components and `@media print` CSS grid (horizontal & vertical orientations, column/row density presets, multi-page auto-pagination, Letter/A4, optional Name/Date/Score header, printable answer key)

## Phase 2: Visual Online Flash Cards, Stats & Kid Profiles
- Continuous flash card loop with keyboard and custom on-screen number pad
- Auto-submit on expected digit count; wrong answer flashes the correct answer and advances
- Timer mode and set-number-of-problems mode
- Local persistence (`IndexedDB` / `localStorage`) for session history, streaks, per-problem response times, per-fact stats, and optional local kid profiles

## Phase 3: Voice Input & Pure Audio Mode
- Browser Web Speech API (`SpeechRecognition`) number parsing & homophone normalization with graceful offline/unsupported fallbacks
- Text-to-speech (`speechSynthesis`) problem narration
- Hands-free Pure Audio (driving) mode with Screen Wake Lock API, echo-safe listen/speak alternation, and auto-restarting recognition loop

## Phase 4: Mascots & Polish
- Expressive SVG caveman & brontosaurus illustrations with CSS/JS reaction animations
- Non-verbal mascot sound effects (Web Audio API / lightweight clips) with prominent mute toggle and Pure Audio auto-ducking
- Final offline PWA polish, install prompts, and accessibility pass
