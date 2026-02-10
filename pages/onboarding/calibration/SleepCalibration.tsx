
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../../context/AppContext';

const SleepCalibration: React.FC = () => {
    const navigate = useNavigate();
    const { saveCalibrationData } = useApp();
    const [selected, setSelected] = useState<string | null>(null);

    const handleContinue = () => {
        if (!selected) return;
        saveCalibrationData('sleep', { description: selected });
        navigate('/onboarding/sleep/step3');
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-gray-100 font-display transition-colors duration-200 min-h-screen flex flex-col">
            <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e8e5] dark:border-[#2a3c2d] bg-surface-light dark:bg-surface-dark px-6 py-4 lg:px-10 z-50 sticky top-0">
                <div className="flex items-center gap-4 text-[#111812] dark:text-white cursor-pointer" onClick={() => navigate('/')}>
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                </div>
                <button onClick={() => navigate('/onboarding/sleep/step3')} className="text-[#111812] dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors">Skip for now</button>
            </header>

            <main className="flex-grow flex flex-col justify-center p-4 md:p-8 lg:p-12 animate-fade-in-up">
                <div className="w-full max-w-[1200px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                        {/* Left Column: Content */}
                        <div className="flex flex-col gap-8 pt-4 lg:py-12">
                            <div className="w-full flex flex-col gap-2">
                                <div className="flex justify-between items-end mb-1">
                                    <p className="text-[#111812] dark:text-gray-200 text-sm font-bold uppercase tracking-wide">Step 2 of 5</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="h-2 flex-grow rounded-full bg-[#dbe6dd] dark:bg-[#2a3c2d] overflow-hidden">
                                        <div className="h-full bg-primary rounded-full" style={{width: '40%'}}></div>
                                    </div>
                                    <span className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">Sleep Focus</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <h1 className="text-[#111812] dark:text-white text-3xl md:text-5xl font-black leading-[1.1] tracking-[-0.02em]">
                                    How would you describe your sleep?
                                </h1>
                                <p className="text-[#556b5a] dark:text-[#a3c9a8] text-base md:text-lg font-normal leading-relaxed">
                                    This helps us identify the right behavioral shifts for your evening.
                                </p>
                                
                                <div className="flex items-center gap-2 p-2 rounded-lg bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 w-fit">
                                    <span className="material-symbols-outlined text-blue-500 text-sm">info</span>
                                    <span className="text-xs text-blue-700 dark:text-blue-300 font-medium">Why asking: Helps differentiate between cortisol (waking up) vs melatonin (falling asleep) protocols.</span>
                                </div>
                            </div>
                            
                            <div className="flex flex-col gap-4 mt-2">
                                {[
                                    { id: 'falling_asleep', icon: 'bedtime', title: 'Trouble Falling Asleep', desc: 'Onset issues' },
                                    { id: 'waking_up', icon: 'alarm_off', title: 'Waking up during the night', desc: 'Maintenance' },
                                    { id: 'feeling_tired', icon: 'battery_alert', title: 'Waking up feeling tired', desc: 'Quality issues' }
                                ].map((option) => (
                                    <label key={option.id} className="group relative cursor-pointer block">
                                        <input 
                                            className="peer sr-only" 
                                            name="sleep_description" 
                                            type="radio" 
                                            value={option.id} 
                                            checked={selected === option.id} 
                                            onChange={() => setSelected(option.id)}
                                        />
                                        <div className={`flex items-center gap-5 rounded-2xl border bg-surface-light dark:bg-surface-dark p-5 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 ${selected === option.id ? 'border-primary ring-1 ring-primary bg-primary/5 dark:bg-primary/10' : 'border-gray-200 dark:border-white/5 hover:border-primary/50'}`}>
                                            <div className={`icon-box flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${selected === option.id ? 'bg-primary text-[#111812]' : 'bg-[#f0f4f1] dark:bg-[#2a3c2d] text-primary'}`}>
                                                <span className="material-symbols-outlined text-2xl">{option.icon}</span>
                                            </div>
                                            <div className="flex flex-col items-start text-left flex-grow">
                                                <span className="text-lg font-bold text-[#111812] dark:text-white">{option.title}</span>
                                                <span className="text-sm text-gray-500 dark:text-gray-400 font-normal mt-0.5">{option.desc}</span>
                                            </div>
                                            <div className={`check-icon transition-all duration-300 text-primary ${selected === option.id ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
                                                <span className="material-symbols-outlined text-2xl">check_circle</span>
                                            </div>
                                        </div>
                                    </label>
                                ))}
                            </div>

                            <div className="flex items-center gap-6 mt-4">
                                <button onClick={() => navigate('/onboarding/step1')} className="text-[#111812] dark:text-gray-300 font-bold hover:text-primary transition-colors px-4">
                                    Back
                                </button>
                                <button 
                                    onClick={handleContinue}
                                    disabled={!selected}
                                    className={`flex-grow h-14 cursor-pointer items-center justify-center rounded-xl bg-primary hover:bg-primary-dark text-[#111812] text-lg font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 transform active:scale-[0.98] ${!selected ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    Continue
                                </button>
                            </div>
                        </div>

                        {/* Right Column: Image (Sticky on Desktop) */}
                        <div className="flex justify-center items-start h-full lg:sticky lg:top-24">
                            <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-[calc(100vh-160px)] max-h-[700px] overflow-hidden rounded-[2rem] bg-gray-100 dark:bg-[#152e1a] shadow-2xl">
                                <div className="absolute inset-0 bg-center bg-no-repeat bg-cover" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1511296933631-18b5f0bc0846?w=800&q=80")'}}>
                                    <div className="absolute inset-0 bg-black/10 dark:bg-black/30"></div>
                                </div>
                                <div className="absolute top-8 right-6 bg-surface-light/95 backdrop-blur-sm dark:bg-surface-dark/95 p-4 rounded-xl shadow-lg z-20 flex gap-4 items-center border border-white/20">
                                    <div className="h-10 w-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-500">
                                        <span className="material-symbols-outlined">nightlight</span>
                                    </div>
                                    <div>
                                        <div className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Circadian Rhythm</div>
                                        <div className="text-sm font-bold text-[#111812] dark:text-white">Low</div>
                                    </div>
                                </div>
                                <div className="absolute bottom-8 left-6 bg-surface-light/95 backdrop-blur-sm dark:bg-surface-dark/95 p-4 rounded-xl shadow-lg z-20 flex gap-4 items-center max-w-[240px] border border-white/20">
                                    <div className="h-10 w-10 bg-orange-50 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-orange-500 shrink-0">
                                        <span className="material-symbols-outlined">analytics</span>
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold text-[#111812] dark:text-white leading-tight">Sleep Debt</div>
                                        <div className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">Analyzing</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="mt-auto py-8 px-6 border-t border-[#f0f4f1] dark:border-[#2a3c2d]">
                <div className="max-w-[960px] mx-auto flex flex-col items-center text-center gap-3">
                    <div className="flex items-center justify-center gap-2 text-gray-400 dark:text-gray-500">
                        <span className="material-symbols-outlined text-lg">medical_services</span>
                        <span className="text-xs font-bold uppercase tracking-wider">Medical Disclaimer</span>
                    </div>
                    <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed max-w-[640px]">
                        This application provides health guidance based on public research but is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default SleepCalibration;
