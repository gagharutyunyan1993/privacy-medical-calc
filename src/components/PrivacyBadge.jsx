import React, { useState, useEffect } from 'react';

export function PrivacyBadge() {
    const [isOffline, setIsOffline] = useState(!navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsOffline(false);
        const handleOffline = () => setIsOffline(true);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    return (
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${isOffline
                ? 'bg-green-100 text-green-800 border-green-200'
                : 'bg-blue-50 text-blue-700 border-blue-100'
            }`}>
            {isOffline ? (
                <>
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span>Offline & Secure</span>
                </>
            ) : (
                <>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                        <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                    </svg>
                    <span>Privacy-First Runtime</span>
                </>
            )}
        </div>
    );
}
