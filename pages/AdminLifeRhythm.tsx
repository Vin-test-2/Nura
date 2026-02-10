
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const AdminLifeRhythm: React.FC = () => {
    const navigate = useNavigate();
    const { lifeRhythm, evolution, momentum } = useApp();

    const getPhaseColor = (phase: string) => {
        switch (phase) {
            case 'EXPANSION': return 'text-green-600 bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800';
            case 'MAINTENANCE': return 'text-blue-600 bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800';
            case 'RECOVERY': return 'text-orange-600 bg-orange-50 dark:bg-orange-900/30 border-orange-200 dark:border-orange-800';
            case 'TRANSITION': return 'text-purple-600 bg-purple-50 dark:bg-purple-900/30 border-purple-200 dark:border-purple-800';
            default: return 'text-gray-600 bg-gray-50 border-gray-200';
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white min-h-screen font-display flex flex-col p-8">
            <header className="flex justify-between items-center mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
                <div>
                    <h1 className="text-2xl font-bold font-mono">Life Rhythm Intelligence</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Longitudinal behavioral pattern analysis</p>
                </div>
                <button onClick={() => navigate('/dashboard')} className="text-sm font-bold text-gray-500 hover:text-primary transition-colors">
                    Back to App
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {/* Active Phase Card */}
                <div className="col-span-1 md:col-span-2 lg:col-span-1 bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-4">Current Behavioral Phase</h2>
                    <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-xl border ${getPhaseColor(lifeRhythm.currentPhase)} mb-4`}>
                        <span className="material-symbols-outlined text-2xl">
                            {lifeRhythm.currentPhase === 'EXPANSION' ? 'rocket_launch' : 
                             lifeRhythm.currentPhase === 'MAINTENANCE' ? 'anchor' : 
                             lifeRhythm.currentPhase === 'RECOVERY' ? 'healing' : 'swap_horiz'}
                        </span>
                        <span className="text-xl font-black tracking-tight">{lifeRhythm.currentPhase}</span>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                        <p><strong>Confidence:</strong> {lifeRhythm.phaseConfidence}%</p>
                        <p><strong>Updated:</strong> {new Date(lifeRhythm.lastUpdateDate).toLocaleDateString()}</p>
                    </div>
                </div>

                {/* Weekly Rhythm Analysis */}
                <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-4">Weekly Adherence Rhythm</h2>
                    <div className="flex items-end gap-4 h-32 mb-2">
                        <div className="flex-1 flex flex-col justify-end gap-2">
                            <div className="bg-blue-500/20 dark:bg-blue-500/40 rounded-t-lg w-full relative group" style={{height: `${lifeRhythm.weekdayAdherence * 100}%`}}>
                                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold">{Math.round(lifeRhythm.weekdayAdherence * 100)}%</span>
                            </div>
                            <span className="text-center text-xs font-bold text-gray-500">Weekday</span>
                        </div>
                        <div className="flex-1 flex flex-col justify-end gap-2">
                            <div className="bg-purple-500/20 dark:bg-purple-500/40 rounded-t-lg w-full relative group" style={{height: `${lifeRhythm.weekendAdherence * 100}%`}}>
                                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold">{Math.round(lifeRhythm.weekendAdherence * 100)}%</span>
                            </div>
                            <span className="text-center text-xs font-bold text-gray-500">Weekend</span>
                        </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                        <p className="text-xs text-gray-500">
                            {lifeRhythm.weekdayAdherence - lifeRhythm.weekendAdherence > 0.2 
                                ? "Significant weekend drop-off detected. Recommendations adjusted." 
                                : "Stable weekly consistency."}
                        </p>
                    </div>
                </div>

                {/* Detected Patterns */}
                <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-4">Detected Macro Patterns</h2>
                    <div className="space-y-3">
                        {lifeRhythm.activePatterns.length > 0 ? (
                            lifeRhythm.activePatterns.map((pattern, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-100 dark:border-gray-700">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-[#111812] dark:text-white">{pattern.patternType.replace('_', ' ')}</span>
                                        <span className="text-[10px] text-gray-500">Strength: {pattern.patternStrength}/100</span>
                                    </div>
                                    <span className="text-xs font-mono text-primary font-bold">{pattern.confidenceScore}% Conf</span>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-gray-400 italic">No strong macro patterns detected yet.</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Longitudinal Data Table */}
            <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/5">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider">90-Day Stability Vectors</h2>
                </div>
                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-sm font-bold mb-2">Momentum Stability</h3>
                            <div className="h-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                <div className="h-full bg-primary" style={{width: `${momentum.score}%`}}></div>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Current Score: {momentum.score}/100</p>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold mb-2">Energy Trajectory</h3>
                            <div className="flex items-center gap-2">
                                <span className={`material-symbols-outlined ${evolution.trajectory.energy === 'improving' ? 'text-green-500' : evolution.trajectory.energy === 'declining' ? 'text-red-500' : 'text-gray-400'}`}>
                                    {evolution.trajectory.energy === 'improving' ? 'trending_up' : evolution.trajectory.energy === 'declining' ? 'trending_down' : 'remove'}
                                </span>
                                <span className="text-sm capitalize">{evolution.trajectory.energy}</span>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold mb-2">Consistency Trend</h3>
                            <div className="flex items-center gap-2">
                                <span className={`material-symbols-outlined ${evolution.trajectory.consistency === 'improving' ? 'text-green-500' : evolution.trajectory.consistency === 'declining' ? 'text-red-500' : 'text-gray-400'}`}>
                                    {evolution.trajectory.consistency === 'improving' ? 'trending_up' : evolution.trajectory.consistency === 'declining' ? 'trending_down' : 'remove'}
                                </span>
                                <span className="text-sm capitalize">{evolution.trajectory.consistency}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminLifeRhythm;
