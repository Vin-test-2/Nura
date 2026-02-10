
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { GeminiNarrativeService } from '../../services/GeminiNarrativeService';
import { PRACTICES } from '../../data/knowledgeBase';

const DashboardGeneration: React.FC = () => {
    const navigate = useNavigate();
    const { setFirstVisitCompleted, onboarding, setGeminiNarrative, activeProtocols } = useApp();

    useEffect(() => {
        // Trigger Gemini Generation
        const generateInitialNarrative = async () => {
            const practices = activeProtocols.map(id => PRACTICES[id]).filter(Boolean);
            
            const narrative = await GeminiNarrativeService.generateGuidanceNarrative(
                {
                    goal: onboarding.selectedGoal || 'general health',
                    sleep_quality: 3, // Default baseline for new users
                    energy_level: 3,
                    stress_level: 3
                },
                practices,
                'onboarding'
            );

            if (narrative) {
                setGeminiNarrative(narrative);
            }
        };

        generateInitialNarrative();

        // Total sequence is 3 seconds
        const timer = setTimeout(() => {
            setFirstVisitCompleted(true);
            navigate('/dashboard');
        }, 3100); // 3.1s to allow final state to settle briefly

        return () => {
            clearTimeout(timer);
        };
    }, [navigate, setFirstVisitCompleted, onboarding.selectedGoal, activeProtocols, setGeminiNarrative]);

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-gray-100 font-display transition-colors duration-200 min-h-screen flex flex-col overflow-hidden relative">
            <div className="absolute inset-0 bg-radial-gradient from-primary/5 via-transparent to-transparent opacity-20"></div>
            
            <main className="flex-grow flex flex-col items-center justify-center p-4 relative z-10">
                <div className="w-full max-w-[1024px] flex flex-col items-center justify-center gap-4">
                    
                    {/* Cinematic Node Animation */}
                    <div className="relative flex items-center justify-center w-[250px] h-[250px] md:w-[350px] md:h-[350px]">
                        <div className="absolute w-2 h-2 bg-primary rounded-full shadow-[0_0_20px_rgba(19,236,55,0.8)] z-10"></div>
                        <div className="absolute w-24 h-24 border border-primary/20 rounded-full animate-pulse-slow"></div>
                        <div className="absolute w-48 h-48 border-[0.5px] border-primary/30 rounded-full animate-spin-slow border-t-transparent border-b-transparent"></div>
                        <div className="absolute w-48 h-48 border-[0.5px] border-primary/10 rounded-full rotate-45"></div>
                        <div className="absolute w-72 h-72 border border-dashed border-primary/20 rounded-full animate-spin-reverse"></div>
                        <div className="absolute w-[300px] h-[300px] border-[0.5px] border-primary/5 rounded-full animate-breathing"></div>
                        <div className="absolute inset-0 bg-radial-gradient from-primary/5 to-transparent rounded-full blur-3xl opacity-30"></div>
                    </div>
                    
                    {/* Steps List */}
                    <div className="w-full max-w-sm relative mt-4">
                        <div className="absolute left-6 top-10 bottom-10 w-[1px] bg-gray-100 dark:bg-gray-800 z-0"></div>
                        <div className="flex flex-col gap-6 relative z-10">
                            
                            {/* Step 1: 0s - 1s */}
                            <div className="relative pl-12 animate-step-sequence-1 opacity-100">
                                <div className="glass-card flex items-center justify-between">
                                    <p className="text-sm md:text-base font-light tracking-wide pr-4">Analyzing your unique health profile...</p>
                                    <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-primary text-xl opacity-0 animate-check-pop" style={{animationDelay: '0.8s'}}>check_circle</span>
                                    </div>
                                </div>
                                <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-transparent overflow-hidden">
                                    <div className="w-full bg-primary/40 animate-progress-grow" style={{animationDelay: '0s', animationDuration: '1s'}}></div>
                                </div>
                            </div>

                            {/* Step 2: 1s - 2s */}
                            <div className="relative pl-12 animate-step-sequence-2 opacity-40">
                                <div className="glass-card flex items-center justify-between">
                                    <p className="text-sm md:text-base font-light tracking-wide pr-4">Crafting your personalized daily protocols...</p>
                                    <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-primary text-xl opacity-0 animate-check-pop" style={{animationDelay: '1.8s'}}>check_circle</span>
                                    </div>
                                </div>
                                <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-transparent overflow-hidden">
                                    <div className="w-full bg-primary/40 animate-progress-grow" style={{animationDelay: '1s', animationDuration: '1s'}}></div>
                                </div>
                            </div>

                            {/* Step 3: 2s - 3s */}
                            <div className="relative pl-12 animate-step-sequence-3 opacity-40">
                                <div className="glass-card flex items-center justify-between">
                                    <p className="text-sm md:text-base font-light tracking-wide pr-4">Securing your comprehensive health memory...</p>
                                    <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-primary text-xl opacity-0 animate-check-pop" style={{animationDelay: '2.8s'}}>check_circle</span>
                                    </div>
                                </div>
                                <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-transparent overflow-hidden">
                                    <div className="w-full bg-primary/40 animate-progress-grow" style={{animationDelay: '2s', animationDuration: '1s'}}></div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DashboardGeneration;
