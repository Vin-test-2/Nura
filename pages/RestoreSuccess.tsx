import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const RestoreSuccess: React.FC = () => {
    const navigate = useNavigate();
    const { userName } = useApp();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/dashboard');
        }, 2500);
        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-text-main dark:text-text-main-dark transition-colors duration-200 min-h-screen flex flex-col opacity-0 animate-fade-in">
            <div className="fixed inset-0 bg-hero-gradient dark:bg-hero-gradient-dark -z-10"></div>
            <div className="fixed top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

            <main className="flex-grow flex items-center justify-center p-4 py-24 relative overflow-hidden">
                <div className="relative w-full max-w-[520px] bg-white dark:bg-[#122116] rounded-[32px] shadow-2xl p-8 md:p-12 z-10 border border-white/60 dark:border-white/5 backdrop-blur-sm opacity-0 animate-fade-in-up animate-delay-100">
                    <div className="flex flex-col items-center text-center">
                        <div className="w-24 h-24 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 mb-6 shadow-glow animate-bounce-slow">
                            <span className="material-symbols-outlined text-5xl">check_circle</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-black text-text-main dark:text-white mb-3 tracking-tight animate-fade-in animate-delay-200">
                            Restore Complete
                        </h1>
                        <p className="text-text-main/60 dark:text-white/60 leading-relaxed max-w-sm mx-auto text-balance mb-8 animate-fade-in animate-delay-300">
                            Welcome back, {userName}. Your progress has been successfully recovered.
                        </p>
                        <div className="flex items-center gap-2 text-sm text-text-main/40 dark:text-white/30 animate-fade-in animate-delay-300">
                            <span className="material-symbols-outlined text-base animate-spin">progress_activity</span>
                            <span>Redirecting to dashboard...</span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default RestoreSuccess;