
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../../context/AppContext';

export const LongevityStep3: React.FC = () => {
    const navigate = useNavigate();
    const { saveCalibrationData } = useApp();
    const [selected, setSelected] = useState<string | null>(null);

    const handleContinue = () => {
        if (!selected) return;
        saveCalibrationData('longevity_family', { history: selected });
        navigate('/onboarding/longevity/step4');
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-gray-100 font-display transition-colors duration-200 min-h-screen flex flex-col">
             <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e8e5] dark:border-[#2a3c2d] bg-surface-light dark:bg-surface-dark px-6 py-4 lg:px-10 z-50 sticky top-0">
                <div className="flex items-center gap-4 text-[#111812] dark:text-white cursor-pointer" onClick={() => navigate('/')}>
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                </div>
                <button onClick={() => navigate('/onboarding/longevity/step4')} className="text-[#111812] dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors">Skip for now</button>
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
                                    <span className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">Longevity Focus</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <h1 className="text-[#111812] dark:text-white text-3xl md:text-5xl font-black leading-[1.1] tracking-[-0.02em]">
                                    Family History Focus?
                                </h1>
                                <p className="text-[#556b5a] dark:text-[#a3c9a8] text-base md:text-lg font-normal leading-relaxed">
                                    Prevention starts with knowing where to look.
                                </p>
                            </div>
                            <div className="flex flex-col gap-4 mt-2">
                                {[
                                    { id: 'heart', icon: 'favorite', title: 'Heart Health', desc: 'Cardiovascular focus' },
                                    { id: 'brain', icon: 'psychology', title: 'Brain Health', desc: 'Neurodegenerative prevention' },
                                    { id: 'metabolic', icon: 'bolt', title: 'Metabolic', desc: 'Diabetes, Insulin resistance' }
                                ].map(opt => (
                                    <label key={opt.id} className="group relative cursor-pointer block">
                                        <input className="peer sr-only" name="family_history" type="radio" value={opt.id} checked={selected === opt.id} onChange={() => setSelected(opt.id)} />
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
                                <button onClick={() => navigate('/onboarding/calibrate/longevity')} className="text-[#111812] dark:text-gray-300 font-bold hover:text-primary transition-colors px-4">Back</button>
                                <button onClick={handleContinue} disabled={!selected} className={`flex-grow h-14 cursor-pointer items-center justify-center rounded-xl bg-primary hover:bg-primary-dark text-[#111812] text-lg font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 transform active:scale-[0.98] ${!selected ? 'opacity-50 cursor-not-allowed' : ''}`}>Continue</button>
                            </div>
                        </div>
                        <div className="flex justify-center items-start h-full lg:sticky lg:top-24">
                            <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-[calc(100vh-160px)] max-h-[700px] overflow-hidden rounded-[2rem] bg-gray-100 dark:bg-[#152e1a] shadow-2xl">
                                <div className="absolute inset-0 bg-center bg-no-repeat bg-cover" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&q=80")'}}>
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

export const LongevityStep4: React.FC = () => {
    const navigate = useNavigate();
    const { saveCalibrationData } = useApp();
    const [selected, setSelected] = useState<string | null>(null);

    const handleContinue = () => {
        if (!selected) return;
        saveCalibrationData('longevity_screening', { status: selected });
        navigate('/onboarding/longevity/step5');
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-gray-100 font-display transition-colors duration-200 min-h-screen flex flex-col">
             <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e8e5] dark:border-[#2a3c2d] bg-surface-light dark:bg-surface-dark px-6 py-4 lg:px-10 z-50 sticky top-0">
                <div className="flex items-center gap-4 text-[#111812] dark:text-white cursor-pointer" onClick={() => navigate('/')}>
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                </div>
                <button onClick={() => navigate('/onboarding/longevity/step5')} className="text-[#111812] dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors">Skip for now</button>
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
                                    <span className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">Longevity Focus</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <h1 className="text-[#111812] dark:text-white text-3xl md:text-5xl font-black leading-[1.1] tracking-[-0.02em]">
                                    Current Screening Status?
                                </h1>
                                <p className="text-[#556b5a] dark:text-[#a3c9a8] text-base md:text-lg font-normal leading-relaxed">
                                    Early detection is the best intervention.
                                </p>
                            </div>
                            <div className="flex flex-col gap-4 mt-2">
                                {[
                                    { id: 'none', icon: 'medical_services', title: 'None / Standard', desc: 'Yearly physical only' },
                                    { id: 'basic', icon: 'bloodtype', title: 'Basic Panels', desc: 'Lipids, Glucose, etc.' },
                                    { id: 'advanced', icon: 'biotech', title: 'Advanced', desc: 'ApoB, DEXA, Vo2 Max' }
                                ].map(opt => (
                                    <label key={opt.id} className="group relative cursor-pointer block">
                                        <input className="peer sr-only" name="screening_level" type="radio" value={opt.id} checked={selected === opt.id} onChange={() => setSelected(opt.id)} />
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
                                <button onClick={() => navigate('/onboarding/longevity/step3')} className="text-[#111812] dark:text-gray-300 font-bold hover:text-primary transition-colors px-4">Back</button>
                                <button onClick={handleContinue} disabled={!selected} className={`flex-grow h-14 cursor-pointer items-center justify-center rounded-xl bg-primary hover:bg-primary-dark text-[#111812] text-lg font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 transform active:scale-[0.98] ${!selected ? 'opacity-50 cursor-not-allowed' : ''}`}>Continue</button>
                            </div>
                        </div>
                        <div className="flex justify-center items-start h-full lg:sticky lg:top-24">
                            <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-[calc(100vh-160px)] max-h-[700px] overflow-hidden rounded-[2rem] bg-gray-100 dark:bg-[#152e1a] shadow-2xl">
                                <div className="absolute inset-0 bg-center bg-no-repeat bg-cover" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80")'}}>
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

export const LongevityStep5: React.FC = () => {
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
                                    Your healthspan plan is ready.
                                </h1>
                                <p className="text-[#556b5a] dark:text-[#a3c9a8] text-lg md:text-xl font-medium leading-relaxed">
                                    We've focused on marginal gains that compound over decades.
                                </p>
                            </div>
                            <div className="flex flex-col gap-4 mt-2">
                                <div className="flex flex-col gap-5 rounded-2xl border border-gray-200/50 dark:border-white/10 bg-white/60 dark:bg-surface-dark/60 backdrop-blur-sm p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-4 opacity-50"><span className="material-symbols-outlined text-primary text-4xl">check_circle</span></div>
                                    <div className="flex items-start gap-4 relative z-10">
                                        <div className="icon-