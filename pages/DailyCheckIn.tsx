
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PRACTICES } from '../data/knowledgeBase';
import { GuidanceEngine } from '../services/GuidanceEngine';
import { GuidanceInput, GuidanceStack } from '../types';
import { GeminiNarrativeService } from '../services/GeminiNarrativeService';

interface LocalCheckInState {
    energy: number;
    sleep: number;
    stress: number;
    focus: number;
    mood: number;
    completedProtocols: string[];
    friction: string[];
    frictionTags: string[];
    reflection: string;
    emotionIntensity: number; // Added: 1-5 scale
}

const DailyCheckIn: React.FC = () => {
    const navigate = useNavigate();
    const { logDailyMetric, logPractice, activeProtocols, userName, onboarding, history, protocolStats, evolution, resetState, userStateGraph, momentum, prediction, cognitiveLoad, drift, lifeRhythm, safety, lifeModel, trajectoryOptimization, setGeminiNarrative } = useApp();
    const [currentTime, setCurrentTime] = useState<'morning' | 'afternoon' | 'evening'>('morning');
    const [isRecalibrating, setIsRecalibrating] = useState(false);

    // Local State
    const [state, setState] = useState<LocalCheckInState>({
        energy: 50,
        sleep: 50,
        stress: 50,
        focus: 50,
        mood: 50,
        completedProtocols: [],
        friction: [],
        frictionTags: [],
        reflection: '',
        emotionIntensity: 3
    });

    const todayStr = new Date().toISOString().split('T')[0];
    const todayDisplay = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

    // Determine current time context
    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setCurrentTime('morning');
        else if (hour < 17) setCurrentTime('afternoon');
        else setCurrentTime('evening');
    }, []);

    // Load existing check-in or init
    useEffect(() => {
        const saved = localStorage.getItem(`hg_checkin_${todayStr}`);
        if (saved) {
            setState(JSON.parse(saved));
        }
    }, [todayStr]);

    // Handle sliders
    const handleSliderChange = (key: keyof LocalCheckInState, value: number) => {
        setState(prev => ({ ...prev, [key]: value }));
    };

    // Handle toggles (friction blocks)
    const toggleFriction = (block: string) => {
        setState(prev => {
            const exists = prev.friction.includes(block);
            return {
                ...prev,
                friction: exists ? prev.friction.filter(f => f !== block) : [...prev.friction, block]
            };
        });
    };

    const toggleFrictionTag = (tag: string) => {
        setState(prev => {
            const exists = prev.frictionTags.includes(tag);
            return {
                ...prev,
                frictionTags: exists ? prev.frictionTags.filter(t => t !== tag) : [...prev.frictionTags, tag]
            };
        });
    };

    // Handle protocol toggle
    const toggleProtocol = (id: string) => {
        setState(prev => {
            const exists = prev.completedProtocols.includes(id);
            return {
                ...prev,
                completedProtocols: exists ? prev.completedProtocols.filter(p => p !== id) : [...prev.completedProtocols, id]
            };
        });
    };

    // Save Logic
    const handleSave = () => {
        // Trigger Cinematic Recalibration Effect
        setIsRecalibrating(true);

        const toScale = (val: number) => Math.max(1, Math.ceil(val / 20));

        // Fire Gemini Generation asynchronously
        GeminiNarrativeService.generateGuidanceNarrative(
            {
                goal: onboarding.selectedGoal || 'general health',
                sleep_quality: toScale(state.sleep),
                energy_level: toScale(state.energy),
                stress_level: toScale(state.stress)
            },
            activeProtocols.map(id => PRACTICES[id]).filter(Boolean),
            'daily_guidance'
        ).then(narrative => {
            if (narrative) setGeminiNarrative(narrative);
        });

        // Defer actual logic to allow animation to play
        setTimeout(() => {
            // Persist local state
            localStorage.setItem(`hg_checkin_${todayStr}`, JSON.stringify(state));

            // 1. Log Metrics
            logDailyMetric({
                energyLevel: toScale(state.energy),
                sleepQuality: toScale(state.sleep),
                stressLevel: toScale(state.stress),
                focusLevel: toScale(state.focus),
                mood: toScale(state.mood),
                frictionBlocks: state.friction,
                frictionTags: state.frictionTags
            });

            // 2. Log Practices
            state.completedProtocols.forEach(id => {
                logPractice({
                    practiceId: id,
                    status: 'completed',
                    note: 'Logged via Daily Check-In'
                });
            });

            // 3. Navigate
            navigate('/dashboard');
        }, 2000); // 2s duration for effect
    };

    const handleLogout = () => {
        resetState();
        navigate('/');
    };

    // Determine protocols to show
    const displayProtocols = activeProtocols.length > 0 
        ? activeProtocols.map(id => PRACTICES[id]).filter(Boolean)
        : [PRACTICES['sunlight_viewing'], PRACTICES['caffeine_delay'], PRACTICES['cold_exposure'], PRACTICES['zone2_cardio'], PRACTICES['protein_breakfast'], PRACTICES['tech_sunset']].filter(Boolean);

    // Get suggested next steps
    const guidanceStack: GuidanceStack = React.useMemo(() => {
        const todaysMetric = evolution.metricsLog.find(m => m.date === todayStr);
        const input: GuidanceInput = {
            goal: onboarding.selectedGoal,
            userName: userName,
            profile: onboarding.diagnosticProfile,
            timeOfDay: currentTime,
            history: history,
            activeProtocols: activeProtocols,
            protocolStats: protocolStats,
            evolutionState: evolution.currentState,
            todaysMetrics: todaysMetric,
            userStateGraph: userStateGraph,
            momentumState: momentum,
            predictionState: prediction,
            cognitiveLoadState: cognitiveLoad,
            driftState: drift,
            lifeRhythmState: lifeRhythm,
            safetyState: safety,
            lifeModelState: lifeModel,
            trajectoryState: trajectoryOptimization
        };
        return GuidanceEngine.generateGuidanceStack(input).stack;
    }, [onboarding.selectedGoal, onboarding.diagnosticProfile, currentTime, history, activeProtocols, protocolStats, evolution.currentState, evolution.metricsLog, todayStr, userStateGraph, momentum, userName, prediction, cognitiveLoad, drift, lifeRhythm, safety, lifeModel, trajectoryOptimization]);

    const suggestions = guidanceStack.secondary.slice(0, 3);

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white h-screen overflow-hidden flex font-display selection:bg-primary/30 relative">
            
            {/* Cinematic Recalibration Overlay */}
            {isRecalibrating && (
                <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background-light/90 dark:bg-background-dark/95 backdrop-blur-xl animate-fade-in">
                    <div className="relative mb-8">
                        <div className="w-4 h-4 bg-primary rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping"></div>
                        <div className="w-32 h-32 border border-primary/30 rounded-full animate-ripple"></div>
                        <div className="w-48 h-48 border border-primary/10 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ripple" style={{animationDelay: '0.3s'}}></div>
                    </div>
                    <h2 className="text-2xl font-bold text-[#111812] dark:text-white tracking-tight animate-pulse">Recalibrating Guidance...</h2>
                    <p className="text-gray-500 mt-2 font-mono text-sm">Processing signals for {todayDisplay}</p>
                </div>
            )}

            {/* Mobile Navigation */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 p-4 flex justify-around shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500" onClick={() => navigate('/dashboard')}>
                    <span className="material-symbols-outlined">wb_sunny</span>
                    <span className="text-xs font-medium">Daily</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-primary">
                    <span className="material-symbols-outlined">check_circle</span>
                    <span className="text-xs font-medium">Check-In</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500" onClick={handleLogout}>
                    <span className="material-symbols-outlined">logout</span>
                    <span className="text-xs font-medium">Exit</span>
                </button>
            </div>

            {/* Sidebar */}
            <nav className="hidden lg:flex w-72 flex-col h-full bg-surface-light dark:bg-surface-dark border-r border-gray-100 dark:border-gray-800/50 flex-shrink-0 z-20 shadow-sm">
                <div className="p-8 pb-4">
                    <div className="flex flex-col gap-4 mb-10 px-2">
                        <img src="https://i.imgur.com/M8k2950.png" alt="Nura" className="h-8 w-auto" />
                        <p className="text-gray-400 dark:text-gray-500 text-xs font-medium uppercase tracking-wider">Mission Control</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <button className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left group" onClick={() => navigate('/dashboard')}>
                            <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-900 dark:text-gray-500 dark:group-hover:text-white">wb_sunny</span>
                            <p className="text-sm font-medium">Daily View</p>
                        </button>
                        <button className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left group" onClick={() => navigate('/library')}>
                            <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-900 dark:text-gray-500 dark:group-hover:text-white">style</span>
                            <p className="text-sm font-medium">Protocol Cards</p>
                        </button>
                        <a className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-muted-green dark:bg-primary/10 text-gray-900 dark:text-white group transition-all relative overflow-hidden" href="#">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                            <span className="material-symbols-outlined text-primary-dark dark:text-primary">check_circle</span>
                            <p className="text-sm font-semibold">Daily Check-In</p>
                        </a>
                        <button className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left group" onClick={() => navigate('/learning')}>
                            <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-900 dark:text-gray-500 dark:group-hover:text-white">menu_book</span>
                            <p className="text-sm font-medium">Learning</p>
                        </button>
                    </div>
                </div>
                <div className="mt-auto p-6 border-t border-gray-100 dark:border-gray-800/50">
                    <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left">
                        <span className="material-symbols-outlined text-gray-400 dark:text-gray-500">settings</span>
                        <p className="text-sm font-medium">Settings & Data</p>
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 h-full overflow-y-auto relative scroll-smooth bg-background-light dark:bg-background-dark">
                <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 pb-32 lg:pb-12 flex flex-col gap-8">
                    <header className="flex flex-col gap-4">
                        <div className="flex items-center gap-2 text-primary font-medium text-sm">
                            <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                            <p>{todayDisplay}</p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h1 className="text-[#111812] dark:text-white text-3xl sm:text-4xl font-bold tracking-tight">Daily Check-In</h1>
                            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl">
                                Capture a quick daily signal to adjust your guidance.
                            </p>
                        </div>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-8 flex flex-col gap-6">
                            {/* Pulse Sliders */}
                            <section className="bg-white dark:bg-surface-dark rounded-3xl p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-100 dark:border-gray-800 animate-fade-in-up">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 rounded-full bg-muted-green dark:bg-primary/10 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined">vital_signs</span>
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-[#111812] dark:text-white">Daily State Pulse</h2>
                                        <p className="text-xs text-gray-400 mt-1">Quick signals — approximate is perfectly fine.</p>
                                    </div>
                                </div>
                                <div className="space-y-8">
                                    {[
                                        { label: 'Energy', key: 'energy', minLabel: 'Drained', maxLabel: 'Vibrant' },
                                        { label: 'Sleep Quality', key: 'sleep', minLabel: 'Restless', maxLabel: 'Restorative' },
                                        { label: 'Stress Level', key: 'stress', minLabel: 'Calm', maxLabel: 'Overwhelmed' },
                                        { label: 'Focus Level', key: 'focus', minLabel: 'Scattered', maxLabel: 'Laser' },
                                        { label: 'Mood', key: 'mood', minLabel: 'Low', maxLabel: 'High' }
                                    ].map((item) => (
                                        <div key={item.key} className="space-y-3">
                                            <div className="flex justify-between text-sm font-medium text-gray-700 dark:text-gray-300">
                                                <span>{item.label}</span>
                                            </div>
                                            <div className="flex items-center gap-4 text-xs text-gray-400">
                                                <span className="w-16 text-right">{item.minLabel}</span>
                                                <input 
                                                    type="range" 
                                                    min="0" 
                                                    max="100" 
                                                    step="1" 
                                                    value={(state as any)[item.key]} 
                                                    onChange={(e) => handleSliderChange(item.key as keyof LocalCheckInState, parseInt(e.target.value))}
                                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                                                />
                                                <span className="w-16">{item.maxLabel}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Protocols */}
                            <section className="bg-white dark:bg-surface-dark rounded-3xl p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-100 dark:border-gray-800 animate-fade-in-up animate-delay-100">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-full bg-muted-green dark:bg-primary/10 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined">checklist</span>
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-[#111812] dark:text-white">What did you try today?</h2>
                                        <p className="text-xs text-gray-500">Which routines did you complete today?</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {displayProtocols.map((p) => (
                                        <label key={p.id} className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer group transition-all select-none">
                                            <input 
                                                type="checkbox" 
                                                className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary/20 dark:border-gray-600 dark:bg-surface-dark cursor-pointer"
                                                checked={state.completedProtocols.includes(p.id)}
                                                onChange={() => toggleProtocol(p.id)}
                                            />
                                            <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white">{p.title}</span>
                                        </label>
                                    ))}
                                </div>
                            </section>

                            {/* Friction */}
                            <section className="bg-white dark:bg-surface-dark rounded-3xl p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-100 dark:border-gray-800 animate-fade-in-up animate-delay-200">
                                <div className="flex justify-between items-center mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-muted-green dark:bg-primary/10 flex items-center justify-center text-primary">
                                            <span className="material-symbols-outlined">schedule</span>
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-[#111812] dark:text-white">Friction Detection</h2>
                                            <p className="text-xs text-gray-500">Where did you encounter resistance today?</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                                    {[
                                        { id: 'Morning', icon: 'wb_twilight', label: 'Morning', time: '6AM - 10AM' },
                                        { id: 'Mid-Day', icon: 'wb_sunny', label: 'Mid-Day', time: '10AM - 2PM' },
                                        { id: 'Afternoon', icon: 'coffee', label: 'Afternoon', time: '2PM - 6PM' },
                                        { id: 'Evening', icon: 'nights_stay', label: 'Evening', time: '6PM - 10PM' }
                                    ].map((block) => (
                                        <button 
                                            key={block.id}
                                            onClick={() => toggleFriction(block.id)}
                                            className={`relative group flex flex-col items-center p-4 rounded-2xl border-2 transition-all text-center gap-3 
                                                ${state.friction.includes(block.id) 
                                                    ? 'border-primary bg-primary/5 shadow-inner' 
                                                    : 'border-transparent bg-gray-5 dark:bg-white/5 hover:border-primary/30'}`}
                                        >
                                            <span className={`material-symbols-outlined transition-colors ${state.friction.includes(block.id) ? 'text-primary' : 'text-gray-400 group-hover:text-primary'}`}>{block.icon}</span>
                                            <div>
                                                <span className="block text-sm font-bold text-gray-800 dark:text-gray-200">{block.label}</span>
                                                <span className="block text-xs text-gray-400">{block.time}</span>
                                            </div>
                                            {state.friction.includes(block.id) ? (
                                                <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-primary border border-primary text-white flex items-center justify-center">
                                                    <span className="material-symbols-outlined text-[10px]">check</span>
                                                </div>
                                            ) : (
                                                <div className="absolute top-2 right-2 w-4 h-4 rounded-full border border-gray-300 dark:border-gray-600 transition-colors"></div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                                <div className="pt-4 border-t border-gray-100 dark:border-gray-800/50">
                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">What caused friction?</p>
                                    <div className="flex flex-wrap gap-2">
                                        {['Low energy', 'Distraction', 'Time pressure', 'Environment', 'Forgot', 'Motivation'].map(tag => (
                                            <button 
                                                key={tag}
                                                onClick={() => toggleFrictionTag(tag)}
                                                className={`px-3 py-1.5 rounded-full border text-xs font-medium transition-colors 
                                                    ${state.frictionTags.includes(tag) 
                                                        ? 'bg-muted-green dark:bg-primary/20 text-primary-dark dark:text-primary border-primary/20' 
                                                        : 'bg-gray-5 dark:bg-white/5 text-gray-500 dark:text-gray-400 border-transparent hover:border-gray-200 dark:hover:border-gray-700'}`}
                                            >
                                                {tag}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </section>

                            {/* Reflection - Emotion Slider */}
                            <section className="bg-white dark:bg-surface-dark rounded-3xl p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-100 dark:border-gray-800 animate-fade-in-up animate-delay-300">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-white/5 flex items-center justify-center text-gray-500">
                                        <span className="material-symbols-outlined text-[18px]">mood</span>
                                    </div>
                                    <h2 className="text-lg font-bold text-[#111812] dark:text-white">How did today feel?</h2>
                                </div>
                                <div className="mb-6 px-2">
                                    <div className="relative pt-6 pb-2">
                                        <input 
                                            type="range" 
                                            min="1" 
                                            max="5" 
                                            step="1"
                                            value={state.emotionIntensity}
                                            onChange={(e) => setState(prev => ({ ...prev, emotionIntensity: parseInt(e.target.value) }))}
                                            className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        />
                                        <div className="flex justify-between mt-2 px-1">
                                            <span className="text-2xl grayscale hover:grayscale-0 transition-all cursor-pointer" onClick={() => setState(prev => ({...prev, emotionIntensity: 1}))}>😐</span>
                                            <span className="text-2xl grayscale hover:grayscale-0 transition-all cursor-pointer" onClick={() => setState(prev => ({...prev, emotionIntensity: 2}))}>🙂</span>
                                            <span className="text-2xl grayscale hover:grayscale-0 transition-all cursor-pointer" onClick={() => setState(prev => ({...prev, emotionIntensity: 3}))}>😊</span>
                                            <span className="text-2xl grayscale hover:grayscale-0 transition-all cursor-pointer" onClick={() => setState(prev => ({...prev, emotionIntensity: 4}))}>😄</span>
                                            <span className="text-2xl grayscale hover:grayscale-0 transition-all cursor-pointer" onClick={() => setState(prev => ({...prev, emotionIntensity: 5}))}>🤩</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="relative">
                                    <textarea 
                                        className="w-full rounded-2xl border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white p-4 focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none text-sm leading-relaxed placeholder:text-gray-400" 
                                        placeholder="Optional note..." 
                                        rows={2}
                                        value={state.reflection}
                                        onChange={(e) => setState(prev => ({ ...prev, reflection: e.target.value }))}
                                    />
                                </div>
                                <div className="flex gap-2 justify-end pt-4">
                                    <button 
                                        onClick={handleSave}
                                        className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-sm transition-all shadow-sm shadow-primary/20 flex items-center gap-2 active:scale-95 duration-200"
                                    >
                                        <span>Complete Check-In</span>
                                        <span className="material-symbols-outlined text-[18px]">check_circle</span>
                                    </button>
                                </div>
                            </section>
                        </div>

                        {/* Sidebar: Next Steps */}
                        <div className="lg:col-span-4 flex flex-col gap-6 animate-fade-in-up animate-delay-300">
                            <section className="bg-muted-green/50 dark:bg-primary/5 rounded-3xl p-6 border border-primary/10 h-full">
                                <div className="flex items-start gap-3 mb-6">
                                    <div className="w-8 h-8 rounded-full bg-white dark:bg-surface-dark shadow-sm flex items-center justify-center text-primary shrink-0">
                                        <span className="material-symbols-outlined text-[20px]">trending_up</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#111812] dark:text-white">Suggested Next Steps</h3>
                                        <p className="text-xs text-gray-500 mt-1">Based on today’s inputs</p>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-3">
                                    {suggestions.length > 0 ? suggestions.map((item, idx) => (
                                        <div key={idx} onClick={() => navigate(`/library/${item.practice.id}`)} className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-white dark:border-gray-800 hover:border-primary/30 transition-all cursor-pointer group">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 text-[10px] uppercase font-bold tracking-wider rounded">{item.practice.category}</span>
                                                <span className="material-symbols-outlined text-gray-300 group-hover:text-primary transition-colors">add_circle</span>
                                            </div>
                                            <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-1">{item.practice.title}</h4>
                                            <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{item.practice.description}</p>
                                            {item.contextReason && (
                                                <p className="text-[10px] text-primary/80 mt-2 font-medium">Why: {item.contextReason}</p>
                                            )}
                                        </div>
                                    )) : (
                                        <div className="text-center p-4 text-gray-400 text-sm">No pending suggestions for now.</div>
                                    )}
                                </div>
                            </section>
                        </div>
                    </div>

                    <footer className="mt-auto border-t border-gray-200 dark:border-gray-800 pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs text-gray-400 dark:text-gray-500">
                            <p className="max-w-3xl leading-relaxed">
                                <strong className="font-bold text-gray-500 dark:text-gray-400 block mb-1">Medical Disclaimer</strong> 
                                This application provides general wellness information and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider.
                            </p>
                            <div className="flex gap-6 whitespace-nowrap">
                                <a className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors" href="#">Privacy Policy</a>
                                <a className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors" href="#">Terms of Service</a>
                            </div>
                        </div>
                    </footer>
                </div>
            </main>
        </div>
    );
};

export default DailyCheckIn;
