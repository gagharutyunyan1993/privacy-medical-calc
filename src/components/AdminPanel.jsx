import React, { useState } from 'react';

export function AdminPanel({ onLoadModel, onClose }) {
    const [jsonConfig, setJsonConfig] = useState(
        `{
  "id": "custom_model",
  "title": "Custom Model",
  "description": "Test your own risk model here.",
  "inputs": [
    {"name": "val1", "label": "Value 1", "type": "number"},
    {"name": "val2", "label": "Value 2", "type": "number"}
  ],
  "python_function": "calculate"
}`
    );

    const [pythonCode, setPythonCode] = useState(
        `def calculate(val1, val2):
    return float(val1) + float(val2)`
    );

    const handleLoad = () => {
        try {
            const config = JSON.parse(jsonConfig);
            onLoadModel({ config, code: pythonCode });
        } catch (e) {
            alert("Invalid JSON: " + e.message);
        }
    };

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden">

                {/* Header */}
                <div className="bg-slate-100 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-slate-800">Developer Console</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-700">
                        ✕
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col md:flex-row overflow-hidden">

                    {/* JSON Editor */}
                    <div className="flex-1 flex flex-col border-r border-slate-200">
                        <div className="bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-500 uppercase">
                            Model Config (JSON)
                        </div>
                        <textarea
                            className="flex-1 p-4 font-mono text-sm resize-none focus:outline-none"
                            value={jsonConfig}
                            onChange={(e) => setJsonConfig(e.target.value)}
                        />
                    </div>

                    {/* Python Editor */}
                    <div className="flex-1 flex flex-col">
                        <div className="bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-500 uppercase">
                            Model Logic (Python)
                        </div>
                        <textarea
                            className="flex-1 p-4 font-mono text-sm resize-none focus:outline-none bg-slate-50"
                            value={pythonCode}
                            onChange={(e) => setPythonCode(e.target.value)}
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-slate-100 px-6 py-4 border-t border-slate-200 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-md text-sm font-medium"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleLoad}
                        className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-md text-sm font-medium shadow-sm"
                    >
                        Load & Test Model
                    </button>
                </div>
            </div>
        </div>
    );
}
