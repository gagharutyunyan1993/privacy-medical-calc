import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export function LandingPage() {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900">
            <Helmet>
                <title>Privacy-First Medical Risk Calculator | Offline & Secure</title>
                <meta name="description" content="Run complex medical risk models (MELD, SCORE2) directly in your browser. Zero data exfiltration. GDPR & HIPAA compliant by design." />
                <meta property="og:title" content="Privacy-First Medical Risk Calculator" />
                <meta property="og:description" content="100% Offline Medical Calculator. No data leaves your device." />
                <meta property="og:type" content="website" />
            </Helmet>

            {/* Navigation */}
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-600/20">
                        P
                    </div>
                    <span className="font-bold text-xl tracking-tight text-slate-900">PrivacyCalc</span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                    <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
                    <a href="#security" className="hover:text-blue-600 transition-colors">Security</a>
                    <a href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</a>
                </div>
                <Link
                    to="/app"
                    className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                    Launch App
                </Link>
            </nav>

            {/* Hero Section */}
            <div className="relative overflow-hidden pt-16 pb-24 lg:pt-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wide mb-8 border border-blue-100 animate-fade-in-up">
                        <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                        New: SCORE2 Model Support
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-tight">
                        Medical Risk Calculation.<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                            Zero Data Leaks.
                        </span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-10 leading-relaxed">
                        Run complex risk models (MELD, SCORE2) directly in your browser using WebAssembly.
                        Patient data <span className="font-semibold text-slate-900">never leaves the device</span>.
                        GDPR & HIPAA compliant by design.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            to="/app"
                            className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 transform hover:-translate-y-1 text-center"
                        >
                            Start Calculating Risk
                        </Link>
                        <a
                            href="https://github.com/gagharutyunyan1993/privacy-medical-calc"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all text-center flex items-center justify-center gap-2"
                        >
                            <svg height="24" viewBox="0 0 16 16" version="1.1" width="24" aria-hidden="true" className="fill-slate-700"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path></svg>
                            View Source
                        </a>
                    </div>
                    <p className="mt-6 text-sm text-slate-400 flex items-center justify-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        Open Source & Free
                    </p>
                </div>

                {/* Abstract Background Shapes */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 opacity-30 pointer-events-none">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
                    <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
                    <div className="absolute -bottom-32 left-1/3 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
                </div>
            </div>

            {/* Features Grid */}
            <div id="features" className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Medical Directors Choose Us</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">
                            We solved the biggest problem in digital health: using modern tools without risking patient privacy.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Physically Private",
                                desc: "Our 'Airplane Mode' guarantee means you can literally disconnect the internet and the app still works perfectly.",
                                icon: "🔒"
                            },
                            {
                                title: "Instant Compliance",
                                desc: "Since no PII is transmitted, you automatically bypass complex GDPR/HIPAA data processing agreements.",
                                icon: "✅"
                            },
                            {
                                title: "Custom Models",
                                desc: "Upload your clinic's proprietary risk formulas via our secure Admin Console. Your IP stays yours.",
                                icon: "⚙️"
                            }
                        ].map((feature, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                                <div className="text-4xl mb-6">{feature.icon}</div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Pricing Section */}
            <div id="pricing" className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Simple, Transparent Pricing</h2>
                        <p className="text-slate-600">Start for free, upgrade for enterprise control.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {/* Free Tier */}
                        <div className="p-8 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 transition-colors">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Starter</h3>
                            <div className="text-4xl font-bold text-slate-900 mb-6">€0</div>
                            <ul className="space-y-4 mb-8 text-slate-600 text-sm">
                                <li className="flex items-center gap-2">✓ MELD & SCORE2 Models</li>
                                <li className="flex items-center gap-2">✓ Offline Mode</li>
                                <li className="flex items-center gap-2">✓ Community Support</li>
                            </ul>
                            <Link to="/app" className="block w-full py-3 px-4 rounded-xl border-2 border-slate-900 text-slate-900 font-bold hover:bg-slate-50 transition-colors text-center">
                                Launch Now
                            </Link>
                        </div>

                        {/* Pro Tier */}
                        <div className="p-8 rounded-2xl border-2 border-blue-600 bg-white relative shadow-xl transform md:-translate-y-4">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                                Most Popular
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Clinic Pro</h3>
                            <div className="text-4xl font-bold text-slate-900 mb-6">€499<span className="text-lg text-slate-500 font-normal">/yr</span></div>
                            <ul className="space-y-4 mb-8 text-slate-600 text-sm">
                                <li className="flex items-center gap-2 text-slate-900 font-medium">✓ Everything in Starter</li>
                                <li className="flex items-center gap-2">✓ Custom Model Uploads</li>
                                <li className="flex items-center gap-2">✓ Audit Logs (CSV Export)</li>
                                <li className="flex items-center gap-2">✓ Priority Email Support</li>
                            </ul>
                            <button className="w-full py-3 px-4 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30">
                                Contact Sales
                            </button>
                        </div>

                        {/* Enterprise Tier */}
                        <div className="p-8 rounded-2xl border border-slate-200 bg-slate-50">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Enterprise</h3>
                            <div className="text-4xl font-bold text-slate-900 mb-6">Custom</div>
                            <ul className="space-y-4 mb-8 text-slate-600 text-sm">
                                <li className="flex items-center gap-2">✓ EHR Integration</li>
                                <li className="flex items-center gap-2">✓ On-Premise Deployment</li>
                                <li className="flex items-center gap-2">✓ SLA & Training</li>
                            </ul>
                            <button className="w-full py-3 px-4 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-white transition-colors">
                                Contact Sales
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-sm">P</div>
                                <span className="font-bold text-lg text-white">PrivacyCalc</span>
                            </div>
                            <p className="text-sm text-slate-500 max-w-xs">
                                The world's first privacy-first medical risk calculator.
                                Built for doctors who care about data security.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">Product</h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/app" className="hover:text-white transition-colors">Calculator</Link></li>
                                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">Legal</h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">GDPR Compliance</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="text-sm">
                            © 2024 PrivacyCalc. All rights reserved.
                        </div>
                        <div className="flex gap-6">
                            <a href="https://github.com/gagharutyunyan1993/privacy-medical-calc" className="text-slate-400 hover:text-white transition-colors">
                                <span className="sr-only">GitHub</span>
                                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
