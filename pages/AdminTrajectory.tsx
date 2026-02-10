
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const AdminTrajectory: React.FC = () => {
    const navigate = useNavigate();
    const { trajectoryOptimization } = useApp();
    const { trajectory, projections, roadmap, planningHorizon, optimizationScore } = trajectoryOptimization;

    const getTrendIcon = (trend: string) => {
        if (trend.includes('IMPROVEMENT')) return 'trending_up';
        if (trend.includes('DECLINE')) return 'trending_down';
        return 'remove';
    };

    const getTrendColor = (trend: string) => {
        if (trend.includes('IMPROVEMENT')) return 'text-green-500';
        if (trend.includes('DECLINE')) return 'text-red-500';
        return 'text-gray-400';
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white min-h-screen font-display flex flex-col p-8">
            <header className="flex justify-between items-center mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
                <div>
                    <h1 className="text-2xl font-bold font-mono">Life Trajectory Intelligence</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Long-term behavioral forecasting & optimization</p>
                </div>
                <button onClick={() => navigate('/dashboard')} className="text-sm font-bold text-gray-500 hover:text-primary transition-colors">
                    Back to App
                </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                
                {/* Main Stats */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-4">Optimization Score</h2>
                        <div className="flex items-center justify-between">
                            <span className="text-5xl font-black text-primary">{optimizationScore.totalScore}</span>
                            <div className="text-right">
                                <div className="text-xs text-gray-500">Stability</div>
                                <div className="font-mono text-sm font-bold">{(optimizationScore.stabilityFactor * 100).toFixed(0)}</div>
                            </div>
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-gray-700 h-2 rounded-full mt-4 overflow-hidden">
                            <div className="h-full bg-primary" style={{width: `${optimizationScore.totalScore}%`}}></div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-4">Planning Horizon</h2>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="material-symbols-outlined text-2xl text-blue-500">
                                {planningHorizon === 'DAILY_STABILIZATION' ? 'anchor' : 
                                 planningHorizon === 'WEEKLY_PLANNING' ? 'calendar_view_week' : 'rocket_launch'}
                            </span>
                            <span className="text-lg font-bold">{planningHorizon.replace(/_/g, ' ')}</span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                            {planningHorizon === 'DAILY_STABILIZATION' ? 'Focusing on immediate consistency and recovery.' : 
                             planningHorizon === 'WEEKLY_PLANNING' ? 'Building habits week by week.' : 
                             'Optimizing for long-term compounding growth.'}
                        </p>
                    </div>

                    <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-4">Behavioral Trends</h2>
                        <div className="space-y-3">
                            {[
                                { label: 'Sleep', trend: trajectory.sleepTrend },
                                { label: 'Energy', trend: trajectory.energyTrend },
                                { label: 'Stress', trend: trajectory.stressTrend },
                                { label: 'Adherence', trend: trajectory.adherenceTrend },
                            ].map((item) => (
                                <div key={item.label} className="flex justify-between items-center text-sm">
                                    <span className="font-medium">{item.label}</span>
                                    <div className={`flex items-center gap-1 ${getTrendColor(item.trend)}`}>
                                        <span className="material-symbols-outlined text-lg">{getTrendIcon(item.trend)}</span>
                                        <span className="text-[10px] font-bold">{item.trend.replace('_', ' ')}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Projections & Roadmap */}
                <div className="lg:col-span-3 space-y-8">
                    
                    {/* Projections */}
                    <div className="bg-white dark:bg-surface-dark p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined text-purple-500">query_stats</span>
                            Outcome Projections
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {projections.map((proj) => (
                                <div key={proj.horizonDays} className="p-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-gray-700">
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-sm font-bold text-gray-500">{proj.horizonDays} Days</span>
                                        <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${proj.regressionRisk === 'LOW' ? 'bg-green-100 text-green-700' : proj.regressionRisk === 'MODERATE' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}`}>
                                            {proj.regressionRisk} Risk
                                        </span>
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span>Adherence Prob.</span>
                                                <span className="font-mono">{proj.adherenceProbability}%</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-gray-200 dark:bg-gray-600 rounded-full">
                                                <div className="h-full bg-blue-500 rounded-full" style={{width: `${proj.adherenceProbability}%`}}></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span>Stabilization</span>
                                                <span className="font-mono">{proj.stabilizationProbability}%</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-gray-200 dark:bg-gray-600 rounded-full">
                                                <div className="h-full bg-green-500 rounded-full" style={{width: `${proj.stabilizationProbability}%`}}></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span>Burnout Risk</span>
                                                <span className="font-mono">{proj.burnoutProbability}%</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-gray-200 dark:bg-gray-600 rounded-full">
                                                <div className="h-full bg-red-500 rounded-full" style={{width: `${proj.burnoutProbability}%`}}></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Strategic Roadmap */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                            <h2 className="text-sm font-bold uppercase tracking-wider mb-4 text-green-600">Active Strategy: Expand & Stabilize</h2>
                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-xs font-bold text-gray-400 mb-2">Habits to Introduce</h3>
                                    {roadmap.habitsToIntroduce.length > 0 ? (
                                        <div className="flex flex-wrap gap-2">
                                            {roadmap.habitsToIntroduce.map(h => (
                                                <span key={h} className="px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 text-xs font-medium rounded-full border border-green-200 dark:border-green-800">{h}</span>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-xs text-gray-400 italic">None currently recommended.</p>
                                    )}
                                </div>
                                <div>
                                    <h3 className="text-xs font-bold text-gray-400 mb-2">Habits to Stabilize</h3>
                                    {roadmap.habitsToStabilize.length > 0 ? (
                                        <div className="flex flex-wrap gap-2">
                                            {roadmap.habitsToStabilize.map(h => (
                                                <span key={h} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-full border border-blue-200 dark:border-blue-800">{h}</span>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-xs text-gray-400 italic">None currently prioritized.</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                            <h2 className="text-sm font-bold uppercase tracking-wider mb-4 text-red-500">Reduction Strategy</h2>
                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-xs font-bold text-gray-400 mb-2">Habits to Pause</h3>
                                    {roadmap.habitsToPause.length > 0 ? (
                                        <div className="flex flex-wrap gap-2">
                                            {roadmap.habitsToPause.map(h => (
                                                <span key={h} className="px-3 py-1 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-xs font-medium rounded-full border border-red-200 dark:border-red-800">{h}</span>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-xs text-gray-400 italic">No pauses recommended.</p>
                                    )}
                                </div>
                                <div>
                                    <h3 className="text-xs font-bold text-gray-400 mb-2">Habits to Reduce Intensity</h3>
                                    {roadmap.habitsToReduce.length > 0 ? (
                                        <div className="flex flex-wrap gap-2">
                                            {roadmap.habitsToReduce.map(h => (
                                                <span key={h} className="px-3 py-1 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 text-xs font-medium rounded-full border border-orange-200 dark:border-orange-800">{h}</span>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-xs text-gray-400 italic">None currently.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminTrajectory;
