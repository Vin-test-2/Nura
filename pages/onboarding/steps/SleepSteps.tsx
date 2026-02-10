
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../../context/AppContext';

export const SleepStep3: React.FC = () => {
    const navigate = useNavigate();
    const { saveCalibrationData } = useApp();
    const [selected, setSelected] = useState<string | null>(null);

    const handleContinue = () => {
        if (!selected) return;
        saveCalibrationData('sleep_caffeine', { timing: selected });
        navigate('/onboarding/sleep/step4');
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-gray-100 font-display transition-colors duration-200 min-h-screen flex flex-col">
             <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e8e5] dark:border-[#2a3c2d] bg-surface-light dark:bg-surface-dark px-6 py-4 lg:px-10 z-50 sticky top-0">
                <div className="flex items-center gap-4 text-[#111812] dark:text-white cursor-pointer" onClick={() => navigate('/')}>
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                </div>
                <button onClick={() => navigate('/onboarding/sleep/step4')} className="text-[#111812] dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors">Skip for now</button>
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
                                    <span className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">Sleep Focus</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <h1 className="text-[#111812] dark:text-white text-3xl md:text-5xl font-black leading-[1.1] tracking-[-0.02em]">
                                    How is your caffeine timing?
                                </h1>
                                <p className="text-[#556b5a] dark:text-[#a3c9a8] text-base md:text-lg font-normal leading-relaxed">
                                    Caffeine has a half-life that can interfere with deep sleep.
                                </p>
                            </div>
                            <div className="flex flex-col gap-4 mt-2">
                                {[
                                    { id: 'early', icon: 'local_cafe', title: 'I drink it right away', desc: 'Upon waking' },
                                    { id: 'delayed', icon: 'schedule', title: 'I delay for 90-120 mins', desc: 'Optimal' },
                                    { id: 'late', icon: 'nightlight', title: 'I drink it late in the day', desc: 'After 2PM' }
                                ].map(opt => (
                                    <label key={opt.id} className="group relative cursor-pointer block">
                                        <input className="peer sr-only" name="caffeine_timing" type="radio" value={opt.id} checked={selected === opt.id} onChange={() => setSelected(opt.id)} />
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
                                <button onClick={() => navigate('/onboarding/calibrate/sleep')} className="text-[#111812] dark:text-gray-300 font-bold hover:text-primary transition-colors px-4">Back</button>
                                <button onClick={handleContinue} disabled={!selected} className={`flex-grow h-14 cursor-pointer items-center justify-center rounded-xl bg-primary hover:bg-primary-dark text-[#111812] text-lg font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 transform active:scale-[0.98] ${!selected ? 'opacity-50 cursor-not-allowed' : ''}`}>Continue</button>
                            </div>
                        </div>
                        <div className="flex justify-center items-start h-full lg:sticky lg:top-24">
                            <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-[calc(100vh-160px)] max-h-[700px] overflow-hidden rounded-[2rem] bg-gray-100 dark:bg-[#152e1a] shadow-2xl">
                                <div className="absolute inset-0 bg-center bg-no-repeat bg-cover" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80")'}}>
                                    <div className="absolute inset-0 bg-black/5 dark:bg-black/20"></div>
                                </div>
                                <div className="absolute top-8 right-6 bg-surface-light/95 backdrop-blur-sm dark:bg-surface-dark/95 p-4 rounded-xl shadow-lg z-20 flex gap-4 items-center border border-white/20">
                                    <div className="h-10 w-10 bg-yellow-50 dark:bg-yellow-900/30 rounded-full flex items-center justify-center text-yellow-500"><span className="material-symbols-outlined">wb_sunny</span></div>
                                    <div><div className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Cortisol</div><div className="text-sm font-bold text-[#111812] dark:text-white">Peak</div></div>
                                </div>
                                <div className="absolute bottom-8 left-6 bg-surface-light/95 backdrop-blur-sm dark:bg-surface-dark/95 p-4 rounded-xl shadow-lg z-20 flex gap-4 items-center max-w-[240px] border border-white/20">
                                    <div className="h-10 w-10 bg-purple-50 dark:bg-purple-900/30 rounded-full flex items-center justify-center text-purple-500 shrink-0"><span className="material-symbols-outlined">waves</span></div>
                                    <div><div className="text-xs font-bold text-[#111812] dark:text-white leading-tight">Adenosine</div><div className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">High</div></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="mt-auto py-8 px-6 border-t border-[#f0f4f1] dark:border-[#2a3c2d]">
                <div className="max-w-[960px] mx-auto flex flex-col items-center text-center gap-3">
                    <div className="flex items-center justify-center gap-2 text-gray-400 dark:text-gray-500"><span className="material-symbols-outlined text-lg">medical_services</span><span className="text-xs font-bold uppercase tracking-wider">Medical Disclaimer</span></div>
                    <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed max-w-[640px]">This application provides health guidance based on public research but is not a substitute for professional medical advice, diagnosis, or treatment.</p>
                </div>
            </footer>
        </div>
    );
};

export const SleepStep4: React.FC = () => {
    const navigate = useNavigate();
    const { saveCalibrationData } = useApp();
    const [selected, setSelected] = useState<string | null>(null);

    const handleContinue = () => {
        if (!selected) return;
        saveCalibrationData('sleep_screen', { timing: selected });
        navigate('/onboarding/sleep/step5');
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-gray-100 font-display transition-colors duration-200 min-h-screen flex flex-col">
             <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e8e5] dark:border-[#2a3c2d] bg-surface-light dark:bg-surface-dark px-6 py-4 lg:px-10 z-50 sticky top-0">
                <div className="flex items-center gap-4 text-[#111812] dark:text-white cursor-pointer" onClick={() => navigate('/')}>
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                </div>
                <button onClick={() => navigate('/onboarding/sleep/step5')} className="text-[#111812] dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors">Skip for now</button>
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
                                    <span className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">Sleep Focus</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <h1 className="text-[#111812] dark:text-white text-3xl md:text-5xl font-black leading-[1.1] tracking-[-0.02em]">
                                    Any late-day screen time?
                                </h1>
                                <p className="text-[#556b5a] dark:text-[#a3c9a8] text-base md:text-lg font-normal leading-relaxed">
                                    Blue light suppresses melatonin production.
                                </p>
                            </div>
                            <div className="flex flex-col gap-4 mt-2">
                                {[
                                    { id: 'none', icon: 'dark_mode', title: 'None / Digital Sunset', desc: 'Device-free zone before sleep.' },
                                    { id: 'occasional', icon: 'smartphone', title: 'Occasional use', desc: 'Checking messages now and then.' },
                                    { id: 'regular', icon: 'laptop_mac', title: 'Regularly before bed', desc: 'Watching TV or scrolling feeds.' }
                                ].map(opt => (
                                    <label key={opt.id} className="group relative cursor-pointer block">
                                        <input className="peer sr-only" name="screen_time" type="radio" value={opt.id} checked={selected === opt.id} onChange={() => setSelected(opt.id)} />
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
                                <button onClick={() => navigate('/onboarding/sleep/step3')} className="text-[#111812] dark:text-gray-300 font-bold hover:text-primary transition-colors px-4">Back</button>
                                <button onClick={handleContinue} disabled={!selected} className={`flex-grow h-14 cursor-pointer items-center justify-center rounded-xl bg-primary hover:bg-primary-dark text-[#111812] text-lg font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 transform active:scale-[0.98] ${!selected ? 'opacity-50 cursor-not-allowed' : ''}`}>Continue</button>
                            </div>
                        </div>
                        <div className="flex justify-center items-start h-full lg:sticky lg:top-24">
                            <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-[calc(100vh-160px)] max-h-[700px] overflow-hidden rounded-[2rem] bg-gray-100 dark:bg-[#152e1a] shadow-2xl">
                                <div className="absolute inset-0 bg-center bg-no-repeat bg-cover" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=800&q=80")'}}>
                                    <div className="absolute inset-0 bg-orange-900/10 dark:bg-black/30 mix-blend-multiply"></div>
                                </div>
                                <div className="absolute top-8 right-6 bg-surface-light/95 backdrop-blur-sm dark:bg-surface-dark/95 p-4 rounded-xl shadow-lg z-20 flex gap-4 items-center border border-white/20 w-auto">
                                    <div className="h-10 w-10 bg-orange-50 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-orange-500 shrink-0"><span className="material-symbols-outlined">block</span></div>
                                    <div><div className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Melatonin</div><div className="text-sm font-bold text-[#111812] dark:text-white">Blocked</div></div>
                                </div>
                                <div className="absolute bottom-12 left-6 bg-surface-light/95 backdrop-blur-sm dark:bg-surface-dark/95 p-4 rounded-xl shadow-lg z-20 flex gap-4 items-center border border-white/20 w-auto max-w-[200px]">
                                    <div className="h-10 w-10 bg-yellow-50 dark:bg-yellow-900/30 rounded-full flex items-center justify-center text-yellow-500 shrink-0"><span className="material-symbols-outlined">wb_sunny</span></div>
                                    <div><div className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Alertness</div><div className="text-sm font-bold text-[#111812] dark:text-white">Elevated</div></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="mt-auto py-8 px-6 border-t border-[#f0f4f1] dark:border-[#2a3c2d]">
                <div className="max-w-[960px] mx-auto flex flex-col items-center text-center gap-3">
                    <div className="flex items-center justify-center gap-2 text-gray-400 dark:text-gray-500"><span className="material-symbols-outlined text-lg">medical_services</span><span className="text-xs font-bold uppercase tracking-wider">Medical Disclaimer</span></div>
                    <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed max-w-[640px]">This application provides health guidance based on public research but is not a substitute for professional medical advice, diagnosis, or treatment.</p>
                </div>
            </footer>
        </div>
    );
};

export const SleepStep5: React.FC = () => {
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
                                    Your sleep strategy is ready.
                                </h1>
                                <p className="text-[#556b5a] dark:text-[#a3c9a8] text-lg md:text-xl font-medium leading-relaxed">
                                    We have aligned your protocols with your primary focus of better rest.
                                </p>
                            </div>
                            <div className="flex flex-col gap-4 mt-2">
                                <div className="flex flex-col gap-5 rounded-2xl border border-gray-200/50 dark:border-white/10 bg-white/60 dark:bg-surface-dark/60 backdrop-blur-sm p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-4 opacity-50"><span className="material-symbols-outlined text-primary text-4xl">check_circle</span></div>
                                    <div className="flex items-start gap-4 relative z-10">
                                        <div className="icon-box flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/30 dark:to-indigo-800/30 text-indigo-600 dark:text-indigo-300 ring-1 ring-indigo-500/10 shadow-sm"><span className="material-symbols-outlined text-2xl">bedtime</span></div>
                                        <div className="flex flex-col">
                                            <span className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 font-bold mb-1">Selected Focus</span>
                                            <span className="text-2xl font-bold text-[#111812] dark:text-white tracking-tight">Sleep Better</span>
                                        </div>
                                    </div>
                                    <hr className="border-gray-200 dark:border-white/10"/>
                                    <div className="flex items-start gap-4 relative z-10">
                                        <div className="icon-box flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 text-green-600 dark:text-green-300 ring-1 ring-green-500/10 shadow-sm"><span className="material-symbols-outlined text-2xl">fact_check</span></div>
                                        <div className="flex flex-col w-full">
                                            <span className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 font-bold mb-2">Key Protocols</span>
                                            <div className="flex flex-wrap gap-3 mt-1">
                                                <span className="inline-flex items-center rounded-full bg-surface-light dark:bg-surface-dark px-4 py-1.5 text-sm font-semibold text-green-700 dark:text-green-300 ring-1 ring-inset ring-green-600/20 shadow-sm hover:shadow-md transition-shadow"><span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2"></span>Caffeine Delay</span>
                                                <span className="inline-flex items-center rounded-full bg-surface-light dark:bg-surface-dark px-4 py-1.5 text-sm font-semibold text-green-700 dark:text-green-300 ring-1 ring-inset ring-green-600/20 shadow-sm hover:shadow-md transition-shadow"><span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2"></span>Morning Light</span>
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
                                <div className="absolute inset-0 bg-center bg-no-repeat bg-cover transform scale-105" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1531353826977-0941b4779a1c?w=800&q=80")'}}>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/30"></div>
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full"></div>
                                        <div className="relative bg-surface-light/10 backdrop-blur-md border border-white/20 p-8 rounded-full flex flex-col items-center justify-center text-center shadow-[0_0_40px_rgba(0,0,0,0.3)] w-48 h-48 animate-float">
                                            <div className="w-20 h-20 rounded-full border-2 border-primary flex items-center justify-center mb-3 shadow-[0_0_15px_rgba(19,236,55,0.3)] bg-black/20">
                                                <span className="material-symbols-outlined text-5xl text-primary drop-shadow-[0_0_10px_rgba(19,236,55,0.8)]">verified</span>
                                            </div>
                                            <span className="text-white font-display font-bold text-lg tracking-wider uppercase drop-shadow-md">Success</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute top-16 right-8 glass-card p-5 rounded-2xl shadow-xl z-20 flex gap-4 items-center animate-float hover:scale-105 transition-transform duration-300 cursor-default">
                                    <div className="h-12 w-12 bg-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-300 border border-indigo-500/30">
                                        <span className="material-symbols-outlined">nights_stay</span>
                                    </div>
                                    <div>
                                        <div className="text-[11px] uppercase font-bold text-gray-300 tracking-wider mb-0.5">Sleep Pressure</div>
                                        <div className="text-base font-bold text-white flex items-center gap-2">Optimized <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]"></span></div>
                                    </div>
                                </div>
                                <div className="absolute bottom-16 left-8 glass-card p-5 rounded-2xl shadow-xl z-20 flex gap-4 items-center max-w-[280px] animate-float-delayed hover:scale-105 transition-transform duration-300 cursor-default">
                                    <div className="h-12 w-12 bg-amber-500/20 rounded-xl flex items-center justify-center text-amber-300 border border-amber-500/30 shrink-0">
                                        <span className="material-symbols-outlined">wb_twilight</span>
                                    </div>
                                    <div>
                                        <div className="text-base font-bold text-white leading-tight mb-0.5">Circadian Rhythm</div>
                                        <div className="text-[11px] uppercase font-bold text-green-300 tracking-wider flex items-center gap-1"><span className="material-symbols-outlined text-sm">sync</span> Aligned</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="mt-auto py-8 px-6 border-t border-[#f0f4f1] dark:border-[#2a3c2d]">
                <div className="max-w-[960px] mx-auto flex flex-col items-center text-center gap-3">
                    <div className="flex items-center justify-center gap-2 text-gray-400 dark:text-gray-500"><span className="material-symbols-outlined text-lg">medical_services</span><span className="text-xs font-bold uppercase tracking-wider">Medical Disclaimer</span></div>
                    <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed max-w-[640px]">This application provides health guidance based on public research but is not a substitute for professional medical advice, diagnosis, or treatment.</p>
                </div>
            </footer>
        </div>
    );
};
