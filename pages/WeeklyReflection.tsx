
import React, { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { InsightReflectionEngine } from '../services/InsightReflectionEngine';
import { GeminiNarrativeService } from '../services/GeminiNarrativeService';
import { PRACTICES } from '../data/knowledgeBase';

// Counter Hook for animation
const useCounter = (end: number, duration = 2000) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        let start = 0;
        const increment = end / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);
        return () => clearInterval(timer);
    }, [end, duration]);
    return count;
};

const WeeklyReflection: React.FC = () => {
    const navigate = useNavigate();
    const { history, evolution, momentum, activeProtocols, onboarding } = useApp();
    const [aiInsight, setAiInsight] = useState<string | null>(null);

    const report = useMemo(() => {
        return InsightReflectionEngine.generateWeeklyReflection(
            history,
            evolution.metricsLog,
            momentum,
            activeProtocols
        );
    }, [history, evolution.metricsLog, momentum, activeProtocols]);

    useEffect(() => {
        // Trigger Gemini summary
        const generateSummary = async () => {
            const practices = activeProtocols.map(id => PRACTICES[id]).filter(Boolean);
            const latestMetric = evolution.metricsLog[evolution.metricsLog.length - 1] || { sleepQuality: 3, energyLevel: 3, stressLevel: 3 };
            
            const narrative = await GeminiNarrativeService.generateGuidanceNarrative(
                {
                    goal: onboarding.selectedGoal || 'general health',
                    sleep_quality: latestMetric.sleepQuality,
                    energy_level: latestMetric.energyLevel,
                    stress_level: latestMetric.stressLevel
                },
                practices,
                'reflection_summary'
            );
            if (narrative) setAiInsight(narrative);
        };
        
        generateSummary();
    }, [activeProtocols, evolution.metricsLog, onboarding.selectedGoal]);

    const animatedScore = useCounter(report.consistencyScore);

    const getTrendIcon = (trend: 'up' | 'flat' | 'down', isInverse = false) => {
        if (trend === 'flat') return { icon: 'remove', color: 'text-gray-400' };
        
        const isGood = isInverse ? trend === 'down' : trend === 'up';
        
        if (isGood) return { icon: 'trending_up', color: 'text-green-500' };
        return { icon: 'trending_down', color: 'text-orange-500' };
    };

    // Pattern Chips logic - simplified mock based on available data
    const getPatternChips = () => {
        const chips = [];
        if (report.trends.sleep === 'up') chips.push({ label: 'Sleep quality rising', type: 'positive' });
        if (report.trends.stress === 'up') chips.push({ label: 'Stress spikes detected', type: 'warning' }); // assuming up means more stress based on engine
        if (report.consistencyScore > 80) chips.push({ label: 'High Consistency', type: 'positive' });
        if (report.consistencyScore < 50) chips.push({ label: 'Rebuilding momentum', type: 'neutral' });
        
        // Add a generic one if empty
        if (chips.length === 0) chips.push({ label: 'Gathering more data', type: 'neutral' });
        return chips;
    };

    const patternChips = getPatternChips();

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white min-h-screen font-display flex flex-col relative overflow-hidden">
            {/* Cinematic Backdrop */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-transparent dark:from-black/40 pointer-events-none z-0"></div>
            
            <header className="sticky top-0 z-50 p-6 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 flex justify-between items-center transition-opacity duration-700 animate-fade-in">
                <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">arrow_back</span>
                    Back
                </button>
                <h1 className="text-lg font-bold">Weekly Reflection</h1>
                <div className="w-8"></div>
            </header>

            <main className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col items-center relative z-10">
                <div className="max-w-2xl w-full space-y-8 pb-20">
                    
                    {/* Hero Insight - Floats up */}
                    <section className="text-center space-y-4 animate-float-up">
                        <div className="inline-flex items-center justify-center p-4 rounded-full bg-primary/10 text-primary mb-2 shadow-glow animate-pulse-slow">
                            <span className="material-symbols-outlined text-4xl">auto_awesome</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">{report.topInsight.title}</h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl mx-auto">
                            {aiInsight || report.topInsight.description}
                        </p>
                        
                        {/* Pattern Highlight Chips */}
                        <div className="flex flex-wrap justify-center gap-2 mt-4 animate-fade-in animate-delay-200">
                            {patternChips.map((chip, i) => (
                                <span 
                                    key={i} 
                                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                                        chip.type === 'positive' ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800' : 
                                        chip.type === 'warning' ? 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-300 dark:border-orange-800' :
                                        'bg-gray-50 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700'
                                    }`}
                                >
                                    {chip.label}
                                </span>
                            ))}
                        </div>
                    </section>

                    {/* Stats Grid - Staggered Entry */}
                    <section className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-float-up" style={{animationDelay: '0.2s'}}>
                        <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col items-center justify-center min-h-[120px]">
                            <span className="text-4xl font-black text-primary transition-all">{animatedScore}%</span>
                            <span className="text-xs uppercase font-bold text-gray-400 tracking-wider mt-1">Consistency</span>
                        </div>
                        {[
                            { label: 'Sleep', trend: report.trends.sleep, icon: 'bedtime' },
                            { label: 'Energy', trend: report.trends.energy, icon: 'bolt' },
                            { label: 'Stress', trend: report.trends.stress, icon: 'self_improvement', inverse: true },
                        ].map((stat, i) => {
                            const style = getTrendIcon(stat.trend, stat.inverse);
                            return (
                                <div key={i} className="bg-white dark:bg-surface-dark p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col items-center justify-center min-h-[120px]">
                                    <div className={`flex items-center gap-1 mb-2 ${style.color}`}>
                                        <span className="material-symbols-outlined text-3xl">{style.icon}</span>
                                    </div>
                                    <span className="text-xs uppercase font-bold text-gray-400 tracking-wider">{stat.label}</span>
                                </div>
                            );
                        })}
                    </section>

                    {/* Adjustment Card - Rising Reveal */}
                    <section className="bg-gradient-to-br from-white to-gray-50 dark:from-surface-dark dark:to-black border border-gray-200 dark:border-gray-800 p-8 rounded-3xl shadow-lg relative overflow-hidden animate-float-up" style={{animationDelay: '0.4s'}}>
                        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                        <div className="relative z-10">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-3 flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">tune</span>
                                Gentle Adjustment
                            </h3>
                            <p className="text-xl font-medium text-[#111812] dark:text-white leading-relaxed">
                                {report.topInsight.actionable}
                            </p>
                        </div>
                    </section>

                    {/* Secondary Insights */}
                    {report.secondaryInsights.length > 0 && (
                        <section className="space-y-4 animate-float-up" style={{animationDelay: '0.6s'}}>
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider px-2">Other Observations</h3>
                            {report.secondaryInsights.map((insight, idx) => (
                                <div key={idx} className="bg-white dark:bg-surface-dark p-5 rounded-2xl border border-gray-100 dark:border-gray-800 flex gap-4 items-start">
                                    <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${insight.type === 'friction' ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-500' : 'bg-blue-50 dark:bg-blue-900/20 text-blue-500'}`}>
                                        <span className="material-symbols-outlined text-xl">{insight.type === 'friction' ? 'warning' : 'analytics'}</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-base mb-1">{insight.title}</h4>
                                        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{insight.description}</p>
                                    </div>
                                </div>
                            ))}
                        </section>
                    )}

                    {/* Reinforcement */}
                    <div className="text-center pt-8 pb-4 animate-float-up" style={{animationDelay: '0.8s'}}>
                        <p className="text-primary-dark dark:text-primary font-medium italic text-lg">"{report.reinforcementMessage}"</p>
                    </div>

                    <button 
                        onClick={() => navigate('/dashboard')}
                        className="w-full py-4 bg-primary hover:bg-primary-dark text-[#111812] font-bold rounded-2xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] animate-fade-in" style={{animationDelay: '1s'}}
                    >
                        Return to Dashboard
                    </button>
                </div>
            </main>
        </div>
    );
};

export default WeeklyReflection;
