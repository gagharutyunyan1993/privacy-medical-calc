# 🛡️ Project Rules: Privacy-First Medical Calculator

These rules are critical for maintaining the "Privacy-First" promise and ensuring technical consistency.

## 1. Technology Stack
*   **Frontend:** React (latest), Vite, Tailwind CSS.
*   **Runtime:** Pyodide (WebAssembly).
*   **Language:** JavaScript (ES6+) for UI, Python (3.x) for Risk Models.
*   **State Management:** React Context or simple State (avoid Redux unless necessary).
*   **Routing:** React Router (if needed, likely single page initially).

## 2. 🔒 Privacy & Security (CRITICAL)
*   **Zero Data Exfiltration:**
    *   **NEVER** send user input (age, gender, lab results) to any server.
    *   **NEVER** use 3rd party analytics that track input fields (e.g., Hotjar, GA with auto-events).
    *   **CSP:** Content Security Policy must be strict. `connect-src` should only allow CDN for loading Pyodide/Assets, NOT for data upload.
*   **Offline First:**
    *   The app must function 100% offline after the initial asset load.
    *   Use Service Workers (PWA) to cache Pyodide and model files.

## 3. Architecture Patterns
*   **Models as Data:**
    *   Risk models should be isolated in `src/models/`.
    *   Each model consists of a Python script (`.py`) and a JSON config (`.json`).
    *   The UI should be *generic* and render forms based on the JSON config.
*   **Pyodide Isolation:**
    *   All Python interaction happens via a dedicated `usePyodide` hook or service.
    *   Do not scatter `pyodide.runPython` calls across UI components.

## 4. UI/UX Guidelines ("Medical Grade")
*   **Aesthetics:** Clean, professional, trustworthy. Use whites, soft grays, and "Medical Blue" (#0056b3).
*   **Typography:** Clear, legible fonts (Inter or Roboto). High contrast for readability.
*   **Feedback:** Always show loading states (e.g., "Initializing Privacy Engine...").
*   **Disclaimer:** Every result screen must have the standard medical disclaimer.

## 5. Coding Standards
*   **Comments:** Explain *why*, not *what*. especially in the Python medical logic.
*   **Types:** Use JSDoc or PropTypes (or TypeScript if we upgrade) to document component props.
*   **File Structure:**
    ```
    src/
      components/   # UI Components
      models/       # Python scripts + JSON configs
      hooks/        # Custom hooks (usePyodide)
      utils/        # JS utilities
    ```
