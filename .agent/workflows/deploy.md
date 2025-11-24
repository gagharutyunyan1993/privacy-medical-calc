---
description: How to deploy the application to static hosting
---

# Deploying the Application

Since this is a client-side only application (SPA + Wasm), it can be hosted on any static file server.

## 1. Build the Project
1.  Run the build command:
    ```bash
    npm run build
    ```
2.  This will create a `dist/` folder containing:
    *   `index.html`
    *   JS/CSS bundles
    *   Pyodide assets (if copied locally) or references to CDN.
    *   Model files (`.py`, `.json`).

## 2. Preview Locally
1.  Test the production build locally before uploading:
    ```bash
    npm run preview
    ```
2.  Open the provided localhost URL.
3.  **Verify:** Check that the calculator works and no 404 errors occur for Wasm files.

## 3. Deploy to GitHub Pages (Recommended for MVP)
1.  Push your code to GitHub.
2.  Go to Repository Settings > Pages.
3.  Select "GitHub Actions" as the source.
4.  Use the standard "Static HTML" workflow or a Vite-specific workflow.

## 4. Deploy to Vercel / Netlify
1.  Connect your GitHub repository.
2.  **Build Command:** `npm run build`
3.  **Output Directory:** `dist`
4.  **Environment Variables:** None needed for the core app.

## 5. Post-Deploy Verification
1.  Visit the public URL.
2.  Open DevTools > Console.
3.  Check for any CSP violations or mixed content errors.
