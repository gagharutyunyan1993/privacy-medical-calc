import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePyodide } from '../hooks/usePyodide';
import { getAvailableModels, getModel } from '../utils/configLoader';
import { PrivacyBadge } from './PrivacyBadge';
import { AdminPanel } from './AdminPanel';
import { AuditLog } from '../utils/AuditLog';

export function CalculatorApp() {
    const { pyodide, isLoading, error, runPython } = usePyodide();
    const [currentModelId, setCurrentModelId] = useState('meld_score');
    const [modelData, setModelData] = useState(null);
    const [showAdmin, setShowAdmin] = useState(false);

    const [inputs, setInputs] = useState({});
    const [result, setResult] = useState(null);
    const [calculationError, setCalculationError] = useState(null);

    // Load model data when selection changes
    useEffect(() => {
        if (modelData && modelData.config.id === currentModelId && currentModelId === 'custom_model') {
            return;
        }

        const data = getModel(currentModelId);
        if (data) {
            setModelData(data);
            resetInputs(data.config);
        }
    }, [currentModelId, modelData]);

    const resetInputs = (config) => {
        const initial = {};
        config.inputs.forEach(input => {
            initial[input.name] = '';
        });
        setInputs(initial);
        setResult(null);
        setCalculationError(null);
    };

    const handleInputChange = (name, value) => {
        setInputs(prev => ({ ...prev, [name]: value }));
    };

    const handleCustomModelLoad = (customData) => {
        setModelData(customData);
        setCurrentModelId('custom_model');
        resetInputs(customData.config);
        setShowAdmin(false);
    };

    const handleCalculate = async () => {
        if (!pyodide || !modelData) return;
        setCalculationError(null);
        setResult(null);

        try {
            await runPython(modelData.code);

            const args = modelData.config.inputs.map(input => {
                const val = inputs[input.name];
                if (input.type === 'number') {
                    const num = parseFloat(val);
                    if (isNaN(num)) throw new Error(`Invalid value for ${input.label}`);
                    return num;
                }
                return `'${val}'`;
            }).join(', ');

            const pythonCall = `${modelData.config.python_function}(${args})`;
            const res = await runPython(pythonCall);
            setResult(res);

            AuditLog.record(currentModelId, inputs, res);

        } catch (err) {
            setCalculationError(err.message);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-blue-600 font-semibold animate-pulse">
                    Initializing Privacy Engine...
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-red-50">
                <div className="text-red-600 font-bold">
                    Critical Error: {error}
                </div>
            </div>
        );
    }

    if (!modelData) return null;

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 relative">
            <Link
                to="/"
                className="absolute top-4 left-4 text-slate-400 hover:text-slate-600 flex items-center gap-1 text-sm font-medium"
            >
                ← Back to Home
            </Link>

            {showAdmin && (
                <AdminPanel
                    onLoadModel={handleCustomModelLoad}
                    onClose={() => setShowAdmin(false)}
                />
            )}

            <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl border border-slate-200">
                <div className="bg-slate-50 px-8 py-4 border-b border-slate-100 flex justify-between items-center">
                    <div className="text-sm font-bold text-blue-900">MedCalc Privacy™</div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={AuditLog.downloadCsv}
                            className="text-xs text-slate-400 hover:text-blue-600 underline"
                            title="Download local history"
                        >
                            Download History
                        </button>
                        <PrivacyBadge />
                    </div>
                </div>

                <div className="p-8">
                    <div className="mb-6 flex gap-2">
                        <div className="flex-1">
                            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                                Select Calculator
                            </label>
                            <select
                                value={currentModelId}
                                onChange={(e) => setCurrentModelId(e.target.value)}
                                className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                            >
                                {getAvailableModels().map(m => (
                                    <option key={m.id} value={m.id}>{m.title}</option>
                                ))}
                                {currentModelId === 'custom_model' && <option value="custom_model">Custom Model (Dev)</option>}
                            </select>
                        </div>
                        <div className="flex items-end">
                            <button
                                onClick={() => setShowAdmin(true)}
                                className="p-2 text-slate-400 hover:text-blue-600 transition-colors"
                                title="Developer Console"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <h1 className="block mt-1 text-2xl leading-tight font-bold text-slate-900">
                        {modelData.config.title}
                    </h1>
                    <p className="mt-2 text-slate-500 text-sm">
                        {modelData.config.description}
                    </p>

                    <div className="mt-6 space-y-4">
                        {modelData.config.inputs.map(input => (
                            <div key={input.name}>
                                <label htmlFor={input.name} className="block text-sm font-medium text-slate-700">
                                    {input.label}
                                </label>

                                {input.type === 'select' ? (
                                    <select
                                        id={input.name}
                                        className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                        value={inputs[input.name] || ''}
                                        onChange={(e) => handleInputChange(input.name, e.target.value)}
                                    >
                                        <option value="" disabled>Select...</option>
                                        {input.options.map(opt => (
                                            <option key={opt} value={opt}>{opt}</option>
                                        ))}
                                    </select>
                                ) : (
                                    <input
                                        type={input.type}
                                        id={input.name}
                                        step={input.step}
                                        min={input.min}
                                        max={input.max}
                                        className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                        value={inputs[input.name] || ''}
                                        onChange={(e) => handleInputChange(input.name, e.target.value)}
                                    />
                                )}
                            </div>
                        ))}

                        <button
                            onClick={handleCalculate}
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 mt-4"
                        >
                            Calculate Risk
                        </button>
                    </div>

                    {calculationError && (
                        <div className="mt-4 p-3 bg-red-50 text-red-700 rounded text-sm">
                            Error: {calculationError}
                        </div>
                    )}

                    {result !== null && (
                        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100 text-center animate-fade-in">
                            <span className="block text-sm font-medium text-blue-600 uppercase">Result</span>
                            <span className="block text-4xl font-bold text-blue-900 mt-1">{result}%</span>
                            <p className="text-xs text-blue-400 mt-2">
                                10-Year Risk Probability
                            </p>
                        </div>
                    )}
                </div>
                <div className="bg-slate-100 px-8 py-4 text-xs text-slate-500 text-center">
                    Disclaimer: For educational and research purposes only. Not a medical device.
                </div>
            </div>
        </div>
    );
}
