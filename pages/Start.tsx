
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Start: React.FC = () => {
    const [name, setName] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const { setUserName } = useApp();
    const navigate = useNavigate();

    const handleStart = async () => {
        setIsSubmitting(true);
        // Simulate a "processing" moment for premium feel
        await new Promise(resolve => setTimeout(resolve, 600));
        
        setUserName(name || 'Friend');
        setIsSubmitting(false);
        setShowSuccess(true);

        // Allow success animation to play briefly
        setTimeout(() => {
            navigate('/onboarding/step1');
        }, 800);
    };

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-text-main dark:text-text-main-dark transition-colors duration-200 min-h-screen flex flex-col opacity-0 animate-fade-in">
            <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-hero-gradient dark:bg-hero-gradient-dark">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none translate-x-1/3 -translate-y-1/4 animate-pulse duration-[5000ms]"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[80px] -z-10 pointer-events-none -translate-x-1/3 translate-y-1/4"></div>
                
                <header className="w-full absolute top-0 z-50 p-6 md:p-10">
                    <div className="flex items-center gap-3 text-text-main dark:text-white cursor-pointer w-fit mx-auto md:mx-0 group" onClick={() => navigate('/')}>
                        <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                    </div>
                </header>

                <main className="flex-grow flex items-center justify-center px-4 md:px-6 relative z-10 py-20">
                    <div className="w-full max-w-[480px] opacity-0 animate-fade-in-up animate-delay-100">
                        <div className="glass-panel p-8 md:p-12 rounded-3xl shadow-xl border border-white/60 dark:border-white/10 flex flex-col items-center text-center relative overflow-hidden backdrop-blur-2xl transition-all duration-500">
                             {/* Success Overlay */}
                            {showSuccess && (
                                <div className="absolute inset-0 bg-white/90 dark:bg-[#122116]/95 z-20 flex flex-col items-center justify-center animate-fade-in">
                                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 mb-4 animate-scale-in">
                                        <span className="material-symbols-outlined text-4xl">check</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-text-main dark:text-white">Let's go, {name || 'Friend'}!</h3>
                                </div>
                            )}

                            <div className="mb-8 relative">
                                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-2 mx-auto shadow-sm">
                                    <span className="material-symbols-outlined text-4xl">person_add</span>
                                </div>
                            </div>
                            <h1 className="text-text-main dark:text-white text-3xl md:text-4xl font-bold tracking-tight mb-8">
                                What should we call you?
                            </h1>
                            <div className="w-full space-y-6">
                                <div className="group relative">
                                    <input 
                                        type="text" 
                                        id="username" 
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleStart()}
                                        disabled={isSubmitting}
                                        className="input-premium peer block w-full rounded-xl border-2 border-gray-200 bg-white/50 px-4 py-4 text-lg font-medium text-text-main placeholder-transparent dark:border-white/10 dark:bg-white/5 dark:text-white text-center disabled:opacity-50" 
                                        placeholder="Your Name" 
                                        autoComplete="off"
                                    />
                                    <label htmlFor="username" className="absolute left-1/2 -translate-x-1/2 -top-2.5 bg-white dark:bg-[#1a2c20] px-2 text-sm font-medium text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-primary dark:text-gray-400 pointer-events-none rounded-full whitespace-nowrap">
                                        Your Name (optional)
                                    </label>
                                </div>
                                <div className="flex items-start justify-center gap-2 text-left bg-gray-50 dark:bg-white/5 p-4 rounded-xl border border-gray-100 dark:border-white/5">
                                    <span className="material-symbols-outlined text-primary text-xl shrink-0 mt-0.5">lock</span>
                                    <p className="text-sm text-text-main/70 dark:text-white/70 font-medium">
                                        Your guidance stays private on this device. No account needed.
                                    </p>
                                </div>
                                <button 
                                    onClick={handleStart}
                                    disabled={isSubmitting}
                                    className="btn-premium w-full flex cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-8 bg-primary text-[#111812] shadow-glow text-lg font-bold leading-normal tracking-wide group"
                                >
                                    {isSubmitting ? (
                                        <span className="material-symbols-outlined animate-spin">progress_activity</span>
                                    ) : (
                                        <>
                                            <span className="mr-2">Start Journey</span>
                                            <span className="material-symbols-outlined transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
                                        </>
                                    )}
                                </button>
                            </div>
                            <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 w-full">
                                <p className="text-xs text-text-main/40 dark:text-white/40 font-medium">
                                    By continuing, you agree to our Terms of Service.
                                </p>
                            </div>
                        </div>
                    </div>
                </main>
                <footer className="w-full py-8 text-center relative z-20 px-4">
                    <div className="max-w-[600px] mx-auto opacity-60 hover:opacity-100 transition-opacity duration-300">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <span className="material-symbols-outlined text-xs text-text-main dark:text-white">medical_information</span>
                            <span className="text-[10px] uppercase font-bold tracking-widest text-text-main dark:text-white">Medical Disclaimer</span>
                        </div>
                        <p className="text-[10px] leading-relaxed text-text-main/60 dark:text-white/60">
                            This app provides guidance for informational purposes only and is not a substitute for professional medical advice. Always seek the advice of your physician.
                        </p>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default Start;
