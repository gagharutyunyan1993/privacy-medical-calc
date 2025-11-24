---
description: How to debug Python code running in WebAssembly (Pyodide)
---

# Debugging Wasm & Python

Debugging Python inside a browser can be tricky. Follow these steps to make it easier.

## 1. The "Console" Trick
Pyodide redirects Python's `stdout` to the browser console.
*   **Action:** Use `print()` liberally in your Python code.
*   **View:** Open Chrome DevTools (`F12`) > Console.
*   **Tip:** Prefix your prints: `print(f"[DEBUG] bilirubin: {bilirubin}")`.

## 2. Catching Python Errors in JS
Python exceptions turn into JavaScript errors.
*   **Code Pattern:**
    ```javascript
    try {
        let result = pyodide.runPython(code);
    } catch (err) {
        console.error("Python Error Details:", err);
        // The 'err' object often contains the full Python stack trace
    }
    ```

## 3. Test Logic in "Pure" Python First
Don't debug the *algorithm* in the browser. Debug it in a local Python file first.
1.  Create `test_local.py` next to your model.
2.  Import your function and run it with standard Python.
3.  Only when it works locally, move it to the browser.

## 4. Pyodide Debug Mode
If Pyodide itself is crashing (rare):
*   Enable debug mode in your initialization:
    ```javascript
    loadPyodide({ debug: true })
    ```
