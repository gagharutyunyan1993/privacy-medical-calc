import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LandingPage } from './components/LandingPage';
import { CalculatorApp } from './components/CalculatorApp';
import { PrivacyPolicy } from './components/PrivacyPolicy';

function App() {
    return (
        <HelmetProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/app" element={<CalculatorApp />} />
                    <Route path="/privacy" element={<PrivacyPolicy />} />
                </Routes>
            </Router>
        </HelmetProvider>
    );
}

export default App;
