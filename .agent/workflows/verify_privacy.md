---
description: How to verify the privacy and offline capabilities of the application
---

# Verifying Privacy & Offline Capability

This workflow ensures that the application meets its core promise: **Zero Data Exfiltration**.

## 1. Prepare the Environment
1.  Run the application locally: `npm run dev` (or `npm run preview` for a production-like build).
2.  Open the application in Chrome/Edge.

## 2. Test 1: The "Airplane Mode" Test
1.  Load the calculator page.
2.  **Action:** Disconnect your computer from the internet (or use Chrome DevTools > Network > Offline).
3.  **Action:** Fill in the form with dummy data.
4.  **Action:** Click "Calculate".
5.  **Expected Result:** The calculation should happen instantly and display the result.
6.  **Failure Condition:** If the app hangs, shows a network error, or fails to calculate, the test fails.

## 3. Test 2: Network Inspection (The "Leak" Test)
1.  Open Chrome DevTools (`F12`).
2.  Go to the **Network** tab.
3.  Clear the log.
4.  **Action:** Fill in the form and click "Calculate".
5.  **Verification:** Look at the Network requests.
    *   ✅ **Pass:** No new requests are fired, OR only local blob/worker requests appear.
    *   ❌ **Fail:** Any request to `google-analytics.com`, `sentry.io`, or your own backend API.

## 4. Test 3: CSP Validation
1.  Inspect the `index.html` or the HTTP headers.
2.  **Verification:** Ensure `Content-Security-Policy` is present.
3.  **Check:** `connect-src` should NOT allow `*` or unknown domains. It should be restricted to `'self'` and trusted CDNs (e.g., `cdn.jsdelivr.net` for Pyodide).
