import { useState, useEffect, useRef } from 'react';

export function usePyodide() {
    const [pyodide, setPyodide] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const load = async () => {
            try {
                // In a real app, we might load this from a local file
                // For MVP, we use the CDN as per the plan
                if (!window.loadPyodide) {
                    const script = document.createElement('script');
                    script.src = "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js";
                    script.onload = async () => {
                        await initPyodide();
                    };
                    script.onerror = () => setError("Failed to load Pyodide script");
                    document.body.appendChild(script);
                } else {
                    await initPyodide();
                }
            } catch (err) {
                setError(err.message);
                setIsLoading(false);
            }
        };

        const initPyodide = async () => {
            try {
                const py = await window.loadPyodide();
                // Pre-load micropip if needed, but for MELD we just need pure Python
                setPyodide(py);
                setIsLoading(false);
            } catch (err) {
                setError(err.message);
                setIsLoading(false);
            }
        };

        load();
    }, []);

    const runPython = async (code, context = {}) => {
        if (!pyodide) throw new Error("Pyodide not loaded");

        // Inject context variables into Python global scope
        for (const [key, value] of Object.entries(context)) {
            pyodide.globals.set(key, value);
        }

        try {
            const result = await pyodide.runPythonAsync(code);
            return result;
        } finally {
            // Cleanup globals to avoid pollution
            for (const key of Object.keys(context)) {
                pyodide.globals.delete(key);
            }
        }
    };

    return { pyodide, isLoading, error, runPython };
}
