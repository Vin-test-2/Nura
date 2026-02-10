
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const goals = [
    {
        id: 'sleep',
        icon: 'bedtime',
        title: 'Sleep better',
        desc: 'Optimize your rest for deeper recovery and mental clarity.',
        colorClass: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white',
        impact: { gain: "Circadian alignment", loss: "Late night screens" }
    },
    {
        id: 'energy',
        icon: 'bolt',
        title: 'Have more energy',
        desc: 'Feel vibrant, focused, and ready to tackle your day.',
        colorClass: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400 group-hover:bg-amber-500 group-hover:text-white',
        impact: { gain: "Stable glucose", loss: "Afternoon crash" }
    },
    {
        id: 'fat-loss',
        icon: 'local_fire_department',
        title: 'Lose fat',
        desc: 'Guidance for sustainable, healthy weight management.',
        colorClass: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 group-hover:bg-red-600 group-hover:text-white',
        impact: { gain: "Metabolic flexibility", loss: "Frequent snacking" }
    },
    {
        id: 'muscle',
        icon: 'fitness_center',
        title: 'Build muscle',
        desc: 'Increase strength, stability, and lean body mass.',
        colorClass: 'bg-slate-100 text-slate-600 dark:bg-slate-700/50 dark:text-slate-300 group-hover:bg-slate-800 group-hover:text-white',
        impact: { gain: "Protein timing", loss: "Low volume training" }
    },
    {
        id: 'stress',
        icon: 'self_improvement',
        title: 'Reduce stress',
        desc: 'Techniques for mindfulness, calm, and nervous system regulation.',
        colorClass: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white',
        impact: { gain: "Vagal tone", loss: "Anxiety loops" }
    },
    {
        id: 'longevity',
        icon: 'vitals',
        title: 'Stay healthy long-term',
        desc: 'Focus on longevity, prevention, and overall well-being.',
        colorClass: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white',
        impact: { gain: "Cellular repair", loss: "Inflammatory habits" }
    }
];

const GoalButton = ({ id, icon, title, desc, colorClass, impact, index, isSelected, onClick }: any) => (
    <button 
        onClick={() => onClick(id)}
        style={{ animationDelay: `${200 + (index * 100)}ms` }}
        className={`group relative flex flex-col text-left p-6 rounded-2xl bg-surface-light dark:bg-surface-dark border shadow-premium hover:shadow-premium-hover transition-all duration-300 ease-out hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background-dark opacity-0 animate-fade-in-up ${isSelected ? 'border-primary ring-1 ring-primary bg-primary/5 dark:bg-primary/5' : 'border-slate-100 dark:border-slate-800'}`}
    >
        {isSelected && (
            <div className="absolute top-4 right-4 text-primary bg-primary/10 rounded-full p-1 animate-scale-in">
                <span className="material-symbols-outlined text-xl font-bold">check</span>
            </div>
        )}
        <div className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl transition-colors duration-300 ${isSelected ? 'bg-primary text-white shadow-lg shadow-primary/30' : colorClass}`}>
            <span className="material-symbols-outlined text-3xl">{icon}</span>
        </div>
        <h3 className={`text-xl font-bold mb-1.5 transition-colors ${isSelected ? 'text-primary' : 'text-slate-900 dark:text-white group-hover:text-primary'}`}>{title}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{desc}</p>
        
        {/* Preview Impact - Reveals on Hover/Selection */}
        <div className={`w-full pt-4 border-t border-slate-100 dark:border-slate-700/50 mt-auto transition-all duration-300 ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
            <div className="flex flex-col gap-2 text-xs">
                <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                    <span className="material-symbols-outlined text-sm font-bold">add</span>
                    <span>{impact.gain}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                    <span className="material-symbols-outlined text-sm font-bold">remove</span>
                    <span>{impact.loss}</span>
                </div>
            </div>
        </div>

        {!isSelected && (
            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-slate-300 group-hover:text-primary">
                <span className="material-symbols-outlined">arrow_forward</span>
            </div>
        )}
    </button>
);

const Onboarding: React.FC = () => {
    const { updateOnboarding } = useApp();
    const navigate = useNavigate();
    const [selected, setSelected] = useState<string | null>(null);

    const handleContinue = () => {
        if (!selected) return;
        
        updateOnboarding({
            selectedGoal: selected,
            calibrationStarted: true
        });

        // Route to the appropriate calibration screen
        switch (selected) {
            case 'sleep': navigate('/onboarding/calibrate/sleep'); break;
            case 'energy': navigate('/onboarding/calibrate/energy'); break;
            case 'fat-loss': navigate('/onboarding/calibrate/fat-loss'); break;
            case 'muscle': navigate('/onboarding/calibrate/muscle'); break;
            case 'stress': navigate('/onboarding/calibrate/stress'); break;
            case 'longevity': navigate('/onboarding/calibrate/longevity'); break;
            default: break;
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-50 font-display antialiased selection:bg-primary/20 selection:text-primary-dark min-h-screen flex flex-col">
            <div className="fixed inset-0 bg-hero-gradient dark:bg-hero-gradient-dark -z-10"></div>
            
            <header className="w-full bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 sticky top-0 z-50">
                <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                    </div>
                    <button onClick={() => navigate('/login')} className="text-sm font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors">
                        Log in
                    </button>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center py-10 px-4 sm:px-6">
                <div className="w-full max-w-4xl flex flex-col gap-10">
                    <div className="w-full max-w-md mx-auto flex flex-col gap-2">
                        <div className="flex justify-between items-end px-1">
                            <span className="text-xs font-bold uppercase tracking-wider text-primary">Step 1 of 5</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-primary to-primary-dark w-[20%] rounded-full shadow-[0_0_10px_rgba(46,204,113,0.5)]"></div>
                        </div>
                    </div>

                    <div className="text-center space-y-3 max-w-2xl mx-auto opacity-0 animate-fade-in-up">
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                            What is your main focus?
                        </h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                            Select the goal that matters most to you right now. We'll curate your expert guidance system based on this choice.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {goals.map((goal, index) => (
                            <GoalButton 
                                key={goal.id} 
                                index={index}
                                isSelected={selected === goal.id}
                                onClick={setSelected}
                                {...goal}
                            />
                        ))}
                    </div>

                    <div className="flex flex-col items-center justify-center pt-8 gap-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '800ms' }}>
                        <button 
                            onClick={handleContinue}
                            disabled={!selected}
                            className={`btn-premium w-full md:w-auto min-w-[280px] h-14 rounded-xl bg-primary hover:bg-primary-dark text-white text-lg font-bold tracking-wide shadow-lg shadow-primary/30 flex items-center justify-center gap-2 ${!selected ? 'opacity-50 cursor-not-allowed transform-none shadow-none' : ''}`}
                        >
                            Continue
                            <span className="material-symbols-outlined text-xl">arrow_forward</span>
                        </button>
                        <button 
                            onClick={() => navigate('/dashboard')}
                            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 text-sm font-medium transition-colors"
                        >
                            I'm not sure yet, skip for now
                        </button>
                    </div>
                </div>
            </main>
            
            <footer className="mt-auto py-8 px-6 border-t border-slate-100 dark:border-slate-800 bg-surface-light dark:bg-surface-dark">
                <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-4 text-slate-400 dark:text-slate-500">
                    <div className="shrink-0 size-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                        <span className="material-symbols-outlined text-lg">medical_services</span>
                    </div>
                    <div className="text-xs leading-relaxed">
                        <strong className="font-semibold text-slate-600 dark:text-slate-400">Medical Safety Disclaimer:</strong>&nbsp;This application functions as a guidance system based on public health research and expert consensus. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a physician before making significant lifestyle changes.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Onboarding;
