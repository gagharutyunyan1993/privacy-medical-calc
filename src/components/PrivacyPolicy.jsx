import React from 'react';
import { Link } from 'react-router-dom';

export function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-sm">
                <Link to="/" className="text-blue-600 hover:underline mb-8 block">← Back to Home</Link>

                <h1 className="text-3xl font-bold text-slate-900 mb-6">Privacy Policy</h1>

                <div className="prose prose-slate">
                    <p className="lead text-xl text-slate-600 mb-6">
                        We take privacy seriously. In fact, we designed this application so that we physically cannot access your data.
                    </p>

                    <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">1. No Data Collection</h2>
                    <p className="text-slate-600 mb-4">
                        This application runs entirely in your browser using WebAssembly. No patient data, risk scores, or usage logs are ever sent to our servers.
                    </p>

                    <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. Local Storage</h2>
                    <p className="text-slate-600 mb-4">
                        If you use the "Audit Log" feature, data is stored in your browser's Local Storage. This data stays on your device and is never uploaded. You can clear it at any time by clearing your browser cache.
                    </p>

                    <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">3. Hosting</h2>
                    <p className="text-slate-600 mb-4">
                        This site is hosted on GitHub Pages. GitHub may collect standard server logs (IP address, User Agent) for security and maintenance, but they cannot see the data you enter into the calculator.
                    </p>
                </div>
            </div>
        </div>
    );
}
