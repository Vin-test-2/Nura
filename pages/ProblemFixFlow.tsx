
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PRACTICES } from '../data/knowledgeBase';

const ProblemFixFlow: React.FC = () => {
    const navigate = useNavigate();
    const { logPractice } = useApp();
    const [selectedProblem, setSelectedProblem] = useState<string | null>(null);

    const problems = [
        { id: 'sleep_onset', label: 'Cannot fall asleep', icon: 'bedtime', relatedProtocols: ['nsdr', 'tech_sunset', 'physiological_sigh'] },
        { id: 'low_energy', label: 'Mid-day slump', icon: 'battery_alert', relatedProtocols: ['nsdr', 'cold_exposure', 'sunlight_viewing'] },
        { id: 'stress', label: 'Anxiety / Overwhelmed', icon: 'psychology', relatedProtocols: ['physiological_sigh', 'nsdr', 'fasted_walk'] },
        { id: 'focus', label: 'Cannot focus', icon: 'center_focus_strong', relatedProtocols: ['cold_exposure', 'caffeine_delay', 'zone2_cardio'] }
    ];

    const handleSelectProtocol = (protocolId: string) => {
        // Navigate to the protocol details to start it
        navigate(`/library/${protocolId}`);
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white min-h-screen font-display flex flex-col p-4 md:p-8">
            <header className="flex justify-between items-center mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/dashboard')} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold font-mono">Problem Fix Flow</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Targeted interventions for immediate needs</p>
                    </div>
                </div>
            </header>

            <main className="max-w-2xl mx-auto w-full flex-1 flex flex-col gap-8">
                {!selectedProblem ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {problems.map(problem => (
                            <button 
                                key={problem.id} 
                                onClick={() => setSelectedProblem(problem.id)}
                                className="flex flex-col items-center justify-center p-8 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-3xl hover:border-primary hover:shadow-lg transition-all gap-4 group"
                            >
                                <div className="w-16 h-16 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                                    <span className="material-symbols-outlined text-3xl">{problem.icon}</span>
                                </div>
                                <span className="font-bold text-lg">{problem.label}</span>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="animate-fade-in-up">
                        <button onClick={() => setSelectedProblem(null)} className="text-sm text-gray-500 hover:text-primary mb-4 flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">arrow_back</span> Back to problems
                        </button>
                        <h2 className="text-xl font-bold mb-6">Recommended Fixes</h2>
                        <div className="flex flex-col gap-4">
                            {problems.find(p => p.id === selectedProblem)?.relatedProtocols.map(pid => {
                                const proto = PRACTICES[pid];
                                if (!proto) return null;
                                return (
                                    <div key={pid} className="flex items-center gap-4 p-4 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm">
                                        <div className="w-16 h-16 rounded-xl bg-cover bg-center shrink-0" style={{backgroundImage: `url('${proto.bgImage}')`}}></div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-lg">{proto.title}</h3>
                                            <p className="text-sm text-gray-500 line-clamp-1">{proto.description}</p>
                                        </div>
                                        <button onClick={() => handleSelectProtocol(pid)} className="px-4 py-2 bg-primary text-[#111812] font-bold rounded-lg hover:bg-primary-dark transition-colors">
                                            Start
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default ProblemFixFlow;
