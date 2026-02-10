
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../../context/AppContext';

export const FatLossStep3: React.FC = () => {
    const navigate = useNavigate();
    const { saveCalibrationData } = useApp();
    const [selected, setSelected] = useState<string | null>(null);

    const handleContinue = () => {
        if (!selected) return;
        saveCalibrationData('fat_meal_freq', { frequency: selected });
        navigate('/onboarding/fat-loss/step4');
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-gray-100 font-display transition-colors duration-200 min-h-screen flex flex-col">
             <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e8e5] dark:border-[#2a3c2d] bg-surface-light dark:bg-surface-dark px-6 py-4 lg:px-10 z-50 sticky top-0">
                <div className="flex items-center gap-4 text-[#111812] dark:text-white cursor-pointer" onClick={() => navigate('/')}>
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                </div>
                <button onClick={() => navigate('/onboarding/fat-loss/step4')} className="text-[#111812] dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors">Skip for now</button>
            </header>
            <main className="flex-grow flex flex-col justify-center p-4 md:p-8 lg:p-12 animate-fade-in-up">
                <div className="w-full max-w-[1200px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                        <div className="flex flex-col gap-8 pt-4 lg:py-12">
                            <div className="w-full flex flex-col gap-2">
                                <div className="flex justify-between items-end mb-1">
                                    <p className="text-[#111812] dark:text-gray-200 text-sm font-bold uppercase tracking-wide">Step 3 of 5</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="h-2 flex-grow rounded-full bg-[#dbe6dd] dark:bg-[#2a3c2d] overflow-hidden">
                                        <div className="h-full bg-primary rounded-full" style={{width: '60%'}}></div>
                                    </div>
                                    <span className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">Fat Loss Focus</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <h1 className="text-[#111812] dark:text-white text-3xl md:text-5xl font-black leading-[1.1] tracking-[-0.02em]">
                                    Typical Meal Frequency?
                                </h1>
                                <p className="text-[#556b5a] dark:text-[#a3c9a8] text-base md:text-lg font-normal leading-relaxed">
                                    Understanding your feeding window helps optimize metabolic flexibility.
                                </p>
                            </div>
                            <div className="flex flex-col gap-4 mt-2">
                                {[
                                    { id: 'snacking', icon: 'tapas', title: 'Frequent Snacking', desc: 'Grazing throughout the day' },
                                    { id: 'standard', icon: 'restaurant', title: '3 Standard Meals', desc: 'Breakfast, Lunch, Dinner' },
                                    { id: 'fasting', icon: 'schedule', title: 'Intermittent Fasting', desc: 'Compressed eating window' }
                                ].map(opt => (
                                    <label key={opt.id} className="group relative cursor-pointer block">
                                        <input className="peer sr-only" name="meal_frequency" type="radio" value={opt.id} checked={selected === opt.id} onChange={() => setSelected(opt.id)} />
                                        <div className={`flex items-center gap-5 rounded-2xl border p-5 shadow-sm transition-all duration-300 hover:shadow-lg ${selected === opt.id ? 'border-primary ring-1 ring-primary bg-primary/5 dark:bg-primary/10' : 'border-gray-200 dark:border-white/5 bg-surface-light dark:bg-surface-dark hover:border-primary/50'}`}>
                                            <div className={`icon-box flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${selected === opt.id ? 'bg-primary text-[#111812]' : 'bg-[#f0f4f1] dark:bg-[#2a3c2d] text-primary'}`}>
                                                <span className="material-symbols-outlined text-2xl">{opt.icon}</span>
                                            </div>
                                            <div className="flex flex-col items-start text-left flex-grow">
                                                <span className="text-lg font-bold text-[#111812] dark:text-white">{opt.title}</span>
                                                <span className="text-sm text-gray-500 dark:text-gray-400 font-normal mt-0.5">{opt.desc}</span>
                                            </div>
                                            <div className={`check-icon transition-all duration-300 text-primary ${selected === opt.id ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
                                                <span className="material-symbols-outlined text-2xl">check_circle</span>
                                            </div>
                                        </div>
                                    </label>
                                ))}
                            </div>
                            <div className="flex items-center gap-6 mt-4">
                                <button onClick={() => navigate('/onboarding/calibrate/fat-loss')} className="text-[#111812] dark:text-gray-300 font-bold hover:text-primary transition-colors px-4">Back</button>
                                <button onClick={handleContinue} disabled={!selected} className={`flex-grow h-14 cursor-pointer items-center justify-center rounded-xl bg-primary hover:bg-primary-dark text-[#111812] text-lg font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 transform active:scale-[0.98] ${!selected ? 'opacity-50 cursor-not-allowed' : ''}`}>Continue</button>
                            </div>
                        </div>
                        <div className="flex justify-center items-start h-full lg:sticky lg:top-24">
                            <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-[calc(100vh-160px)] max-h-[700px] overflow-hidden rounded-[2rem] bg-gray-100 dark:bg-[#152e1a] shadow-2xl">
                                <div className="absolute inset-0 bg-center bg-no-repeat bg-cover" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1543353071-873f17a7a088?w=800&q=80")'}}>
                                    <div className="absolute inset-0 bg-black/5 dark:bg-black/20"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export const FatLossStep4: React.FC = () => {
    const navigate = useNavigate();
    const { saveCalibrationData } = useApp();
    const [selected, setSelected] = useState<string | null>(null);

    const handleContinue = () => {
        if (!selected) return;
        saveCalibrationData('fat_activity', { type: selected });
        navigate('/onboarding/fat-loss/step5');
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-gray-100 font-display transition-colors duration-200 min-h-screen flex flex-col">
             <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e8e5] dark:border-[#2a3c2d] bg-surface-light dark:bg-surface-dark px-6 py-4 lg:px-10 z-50 sticky top-0">
                <div className="flex items-center gap-4 text-[#111812] dark:text-white cursor-pointer" onClick={() => navigate('/')}>
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                </div>
                <button onClick={() => navigate('/onboarding/fat-loss/step5')} className="text-[#111812] dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors">Skip for now</button>
            </header>
            <main className="flex-grow flex flex-col justify-center p-4 md:p-8 lg:p-12 animate-fade-in-up">
                <div className="w-full max-w-[1200px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                        <div className="flex flex-col gap-8 pt-4 lg:py-12">
                            <div className="w-full flex flex-col gap-2">
                                <div className="flex justify-between items-end mb-1">
                                    <p className="text-[#111812] dark:text-gray-200 text-sm font-bold uppercase tracking-wide">Step 4 of 5</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="h-2 flex-grow rounded-full bg-[#dbe6dd] dark:bg-[#2a3c2d] overflow-hidden">
                                        <div className="h-full bg-primary rounded-full" style={{width: '80%'}}></div>
                                    </div>
                                    <span className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">Fat Loss Focus</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <h1 className="text-[#111812] dark:text-white text-3xl md:text-5xl font-black leading-[1.1] tracking-[-0.02em]">
                                    Current Activity Mix?
                                </h1>
                                <p className="text-[#556b5a] dark:text-[#a3c9a8] text-base md:text-lg font-normal leading-relaxed">
                                    We need to balance cardio for burn and resistance for metabolic rate.
                                </p>
                            </div>
                            <div className="flex flex-col gap-4 mt-2">
                                {[
                                    { id: 'cardio', icon: 'directions_run', title: 'Mostly Cardio', desc: 'Running, cycling, swimming' },
                                    { id: 'lifting', icon: 'fitness_center', title: 'Mostly Resistance', desc: 'Weights, calisthenics' },
                                    { id: 'mixed', icon: 'sports_gymnastics', title: 'Mixed / Sports', desc: 'Variety of activities' }
                                ].map(opt => (
                                    <label key={opt.id} className="group relative cursor-pointer block">
                                        <input className="peer sr-only" name="activity_mix" type="radio" value={opt.id} checked={selected === opt.id} onChange={() => setSelected(opt.id)} />
                                        <div className={`flex items-center gap-5 rounded-2xl border p-5 shadow-sm transition-all duration-300 hover:shadow-lg ${selected === opt.id ? 'border-primary ring-1 ring-primary bg-primary/5 dark:bg-primary/10' : 'border-gray-200 dark:border-white/5 bg-surface-light dark:bg-surface-dark hover:border-primary/50'}`}>
                                            <div className={`icon-box flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${selected === opt.id ? 'bg-primary text-[#111812]' : 'bg-[#f0f4f1] dark:bg-[#2a3c2d] text-primary'}`}>
                                                <span className="material-symbols-outlined text-2xl">{opt.icon}</span>
                                            </div>
                                            <div className="flex flex-col items-start text-left flex-grow">
                                                <span className="text-lg font-bold text-[#111812] dark:text-white">{opt.title}</span>
                                                <span className="text-sm text-gray-500 dark:text-gray-400 font-normal mt-0.5">{opt.desc}</span>
                                            </div>
                                            <div className={`check-icon transition-all duration-300 text-primary ${selected === opt.id ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
                                                <span className="material-symbols-outlined text-2xl">check_circle</span>
                                            </div>
                                        </div>
                                    </label>
                                ))}
                            </div>
                            <div className="flex items-center gap-6 mt-4">
                                <button onClick={() => navigate('/onboarding/fat-loss/step3')} className="text-[#111812] dark:text-gray-300 font-bold hover:text-primary transition-colors px-4">Back</button>
                                <button onClick={handleContinue} disabled={!selected} className={`flex-grow h-14 cursor-pointer items-center justify-center rounded-xl bg-primary hover:bg-primary-dark text-[#111812] text-lg font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 transform active:scale-[0.98] ${!selected ? 'opacity-50 cursor-not-allowed' : ''}`}>Continue</button>
                            </div>
                        </div>
                        <div className="flex justify-center items-start h-full lg:sticky lg:top-24">
                            <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-[calc(100vh-160px)] max-h-[700px] overflow-hidden rounded-[2rem] bg-gray-100 dark:bg-[#152e1a] shadow-2xl">
                                <div className="absolute inset-0 bg-center bg-no-repeat bg-cover" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80")'}}>
                                    <div className="absolute inset-0 bg-black/5 dark:bg-black/20"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export const FatLossStep5: React.FC = () => {
    const navigate = useNavigate();

    const handleComplete = () => {
        navigate('/onboarding/generating');
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-gray-100 font-display transition-colors duration-200 min-h-screen flex flex-col">
             <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e8e5] dark:border-[#2a3c2d] bg-surface-light dark:bg-surface-dark px-6 py-4 lg:px-10 z-50 sticky top-0">
                <div className="flex items-center gap-4 text-[#111812] dark:text-white cursor-pointer" onClick={() => navigate('/')}>
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                </div>
                <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Health Memory</h2>
            </header>
            <main className="flex-grow flex flex-col justify-center p-4 md:p-8 lg:p-12 animate-fade-in-up">
                <div className="w-full max-w-[1200px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <div className="flex flex-col gap-8 pt-4 lg:py-12">
                            <div className="w-full flex flex-col gap-2">
                                <div className="flex justify-between items-end mb-1">
                                    <p className="text-[#111812] dark:text-gray-200 text-sm font-bold uppercase tracking-wide">Step 5 of 5</p>
                                    <span className="text-primary text-xs font-bold uppercase tracking-wider whitespace-nowrap drop-shadow-[0_0_8px_rgba(19,236,55,0.4)]">Complete</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="h-2 flex-grow rounded-full bg-[#dbe6dd] dark:bg-[#2a3c2d] overflow-hidden shadow-inner">
                                        <div className="h-full bg-primary rounded-full glow-line transition-all duration-1000 ease-out" style={{width: '100%'}}></div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <h1 className="premium-text-gradient text-4xl md:text-6xl font-black leading-[1.05] tracking-[-0.03em]">
                                    Your metabolic plan is ready.
                                </h1>
                                <p className="text-[#556b5a] dark:text-[#a3c9a8] text-lg md:text-xl font-medium leading-relaxed">
                                    We've combined insulin control strategies with fat-burning protocols.
                                </p>
                            </div>
                            <div className="flex flex-col gap-4 mt-2">
                                <div className="flex flex-col gap-5 rounded-2xl border border-gray-200/50 dark:border-white/10 bg-white/60 dark:bg-surface-dark/60 backdrop-blur-sm p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-4 opacity-50"><span className="material-symbols-outlined text-primary text-4xl">check_circle</span></div>
                                    <div className="flex items-start gap-4 relative z-10">
                                        <div className="icon-box flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/30 text-red-600 dark:text-red-300 ring-1 ring-red-500/10 shadow-sm"><span className="material-symbols-outlined text-2xl">local_fire_department</span></div>
                                        <div className="flex flex-col">
                                            <span className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 font-bold mb-1">Selected Focus</span>
                                            <span className="text-2xl font-bold text-[#111812] dark:text-white tracking-tight">Fat Loss</span>
                                        </div>
                                    </div>
                                    <hr className="border-gray-200 dark:border-white/10"/>
                                    <div className="flex items-start gap-4 relative z-10">
                                        <div className="icon-box flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 text-green-600 dark:text-green-300 ring-1 ring-green-500/10 shadow-sm"><span className="material-symbols-outlined text-2xl">fact_check</span></div>
                                        <div className="flex flex-col w-full">
                                            <span className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 font-bold mb-2">Key Protocols</span>
                                            <div className="flex flex-wrap gap-3 mt-1">
                                                <span className="inline-flex items-center rounded-full bg-surface-light dark:bg-surface-dark px-4 py-1.5 text-sm font-semibold text-green-700 dark:text-green-300 ring-1 ring-inset ring-green-600/20 shadow-sm hover:shadow-md transition-shadow"><span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2"></span>Fasted Walk</span>
                                                <span className="inline-flex items-center rounded-full bg-surface-light dark:bg-surface-dark px-4 py-1.5 text-sm font-semibold text-green-700 dark:text-green-300 ring-1 ring-inset ring-green-600/20 shadow-sm hover:shadow-md transition-shadow"><span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2"></span>Protein Start</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 mt-6">
                                <button onClick={handleComplete} className="group w-full h-16 cursor-pointer items-center justify-center rounded-xl bg-primary hover:bg-primary-dark text-[#111812] text-xl font-bold shadow-[0_0_20px_rgba(19,236,55,0.4)] hover:shadow-[0_0_30px_rgba(19,236,55,0.6)] transition-all duration-300 transform active:scale-[0.99] flex gap-3 animate-pulse-glow relative overflow-hidden">
                                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                                    <span className="material-symbols-outlined text-2xl group-hover:rotate-12 transition-transform">auto_awesome</span> Create My Dashboard
                                </button>
                            </div>
                        </div>
                         <div className="flex justify-center items-center h-full relative">
                            <div className="relative w-full aspect-[4/5] lg:aspect-[4/5] lg:h-[650px] max-h-[700px] overflow-hidden rounded-[2.5rem] bg-gray-900 shadow-2xl ring-1 ring-white/10">
                                <div className="absolute inset-0 bg-center bg-no-repeat bg-cover transform scale-105" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80")'}}>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/30"></div>
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full"></div>
                                        <div className="relative bg-surface-light/10 backdrop-blur-md border border-white/20 p-8 rounded-full flex flex-col items-center justify-center text-center shadow-[0_0_40px_rgba(0,0,0,0.3)] w-48 h-48 animate-float">
                                            <div className="w-20 h-20 rounded-full border-2 border-primary flex items-center justify-center mb-3 shadow-[0_0_15px_rgba(19,236,55,0.3)] bg-black/20">
                                                <span className="material-symbols-outlined text-5xl text-primary drop-shadow-[0_0_10px_rgba(19,236,55,0.8)]">scale</span>
                                            </div>
                                            <span className="text-white font-display font-bold text-lg tracking-wider uppercase drop-shadow-md">Active</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
