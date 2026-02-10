import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { HabitDriftState } from '../types';

const AdminDiagnostics: React.FC = () => {
    const navigate = useNavigate();
    const { prediction, momentum, evolution, history, cognitiveLoad, drift } = useApp();
    const latest = prediction.latestPrediction;

    // Helper to calc color
    const getRiskColor = (risk: string) => {
        if (risk === 'HIGH') return 'text-red-500 bg-red-50 dark:bg-red-900/20';
        if (risk === 'MODERATE') return 'text-orange-500 bg-orange-50 dark:bg-orange-900/20';
        return 'text-green-500 bg-green-50 dark:bg-green-900/20';
    };

    const getLoadColor = (level: string) => {
        if (level === 'OVERLOAD') return 'text-red-600 bg-red-100 dark:bg-red-900/40';
        if (level === 'HIGH') return 'text-orange-600 bg-orange-100 dark:bg-orange-900/40';
        if (level === 'MODERATE') return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/40';
        return 'text-green-600 bg-green-100 dark:bg-green-900/40';
    };

    const getDriftColor = (level: string) => {
        if (level === 'SEVERE_DRIFT') return 'text-red-500 font-bold';
        if (level === 'MODERATE_DRIFT') return 'text-orange-500 font-bold';
        if (level === 'EARLY_DRIFT') return 'text-yellow-500 font-medium';
        return 'text-gray-400';
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white min-h-screen font-display flex flex-col p-8">
            <header className="flex justify-between items-center mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
                <h1 className="text-2xl font-bold font-mono">Founder Diagnostic Panel</h1>
                <button onClick={() => navigate('/dashboard')} className="text-sm font-bold text-gray-500 hover:text-primary transition-colors">
                    Back to App
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Prediction Card */}
                <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-4">Real-time Prediction</h2>
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-4xl font-black">{latest.frictionScore}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getRiskColor(latest.riskLevel)}`}>
                            {latest.riskLevel} Risk
                        </span>
                    </div>
                    <div className="space-y-2">
                        <p className="text-sm text-gray-600 dark:text-gray-300"><strong>Predicted Drop:</strong> {latest.predictedBehaviorDrop ? 'YES' : 'NO'}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300"><strong>Danger Window:</strong> {latest.predictedFrictionWindow || 'None'}</p>
                    </div>
                </div>

                {/* Cognitive Load Card */}
                <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-4">Cognitive Load</h2>
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-4xl font-black">{cognitiveLoad.loadScore}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getLoadColor(cognitiveLoad.loadLevel)}`}>
                            {cognitiveLoad.loadLevel}
                        </span>
                    </div>
                    <div className="space-y-2">
                        <p className="text-sm text-gray-600 dark:text-gray-300"><strong>Suppression:</strong> {cognitiveLoad.activeSuppression ? 'Active' : 'Inactive'}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300"><strong>Mode:</strong> {cognitiveLoad.stabilityMode ? 'Stability' : 'Normal'}</p>
                    </div>
                </div>

                {/* State Vectors */}
                <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-4">State Vectors</h2>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-sm">Momentum Status</span>
                            <span className="text-sm font-mono font-bold text-primary">{momentum.status.toUpperCase()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-sm">Evolution Phase</span>
                            <span className="text-sm font-mono font-bold text-blue-500">{evolution.currentState.toUpperCase()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-sm">Log Count</span>
                            <span className="text-sm font-mono">{history.practiceLog.length}</span>
                        </div>
                    </div>
                </div>

                {/* Drift Summary */}
                <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-4">Drifting Habits</h2>
                    <div className="space-y-2">
                        {Object.values(drift.drifts).length > 0 ? (
                            Object.values(drift.drifts).map((d: HabitDriftState) => (
                                <div key={d.protocolId} className="flex justify-between items-center text-sm">
                                    <span className="truncate w-32">{d.protocolId}</span>
                                    <span className={`${getDriftColor(d.driftLevel)} text-xs uppercase`}>{d.driftLevel.replace('_', ' ')}</span>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-gray-400">No active drifts detected.</p>
                        )}
                    </div>
                </div>
            </div>

            {/* History Table */}
            <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/5">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider">Prediction History</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-500 bg-gray-50 dark:bg-white/5 uppercase">
                            <tr>
                                <th className="px-6 py-3">Timestamp</th>
                                <th className="px-6 py-3">Score</th>
                                <th className="px-6 py-3">Risk</th>
                                <th className="px-6 py-3">Window</th>
                            </tr>
                        </thead>
                        <tbody>
                            {prediction.history.map((p, i) => (
                                <tr key={i} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 font-mono text-xs">{new Date(p.timestamp).toLocaleTimeString()}</td>
                                    <td className="px-6 py-4 font-bold">{p.frictionScore}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getRiskColor(p.riskLevel)}`}>{p.riskLevel}</span>
                                    </td>
                                    <td className="px-6 py-4">{p.predictedFrictionWindow || '-'}</td>
                                </tr>
                            ))}
                            {prediction.history.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-6 py-8 text-center text-gray-400">No history yet. Interact with the app to generate data.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDiagnostics;