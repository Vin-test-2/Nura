
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const AdminSafety: React.FC = () => {
    const navigate = useNavigate();
    const { safety, cognitiveLoad, evolution } = useApp();

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white min-h-screen font-display flex flex-col p-8">
            <header className="flex justify-between items-center mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
                <div>
                    <h1 className="text-2xl font-bold font-mono text-red-500">Safety & Ethics Monitor</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Real-time guardrails status</p>
                </div>
                <button onClick={() => navigate('/dashboard')} className="text-sm font-bold text-gray-500 hover:text-primary transition-colors">
                    Back to App
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {/* Blocked Count */}
                <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-4">Interventions Blocked</h2>
                    <div className="flex items-center gap-4">
                        <span className="text-4xl font-black text-red-500">{safety.blockedCount}</span>
                        <div className="text-xs text-gray-500">
                            Harmful patterns or<br/>fatigue risks prevented
                        </div>
                    </div>
                </div>

                {/* Overload Status */}
                <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-4">Cognitive Safety</h2>
                    <div className="flex items-center gap-4">
                        <span className={`text-4xl font-black ${cognitiveLoad.loadLevel === 'OVERLOAD' ? 'text-red-500' : 'text-green-500'}`}>
                            {cognitiveLoad.loadScore}
                        </span>
                        <div className="flex flex-col">
                            <span className="text-sm font-bold">{cognitiveLoad.loadLevel}</span>
                            <span className="text-xs text-gray-500">Max Score: 100</span>
                        </div>
                    </div>
                </div>

                {/* Evolution Phase */}
                <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-4">Current Phase</h2>
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-3xl text-blue-500">
                            {evolution.currentState === 'struggling' ? 'healing' : 'trending_up'}
                        </span>
                        <span className="text-2xl font-bold capitalize">{evolution.currentState}</span>
                    </div>
                </div>
            </div>

            {/* Logs Table */}
            <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/5">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider">Safety Event Log (Last 50)</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-500 bg-gray-50 dark:bg-white/5 uppercase">
                            <tr>
                                <th className="px-6 py-3">Timestamp</th>
                                <th className="px-6 py-3">Action</th>
                                <th className="px-6 py-3">Rule Applied</th>
                                <th className="px-6 py-3">Reason</th>
                            </tr>
                        </thead>
                        <tbody>
                            {safety.safetyLogs.map((log, i) => (
                                <tr key={i} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 font-mono text-xs text-gray-500">{new Date(log.timestamp).toLocaleTimeString()}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold ${log.actionType === 'BLOCKED' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'}`}>
                                            {log.actionType}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-mono text-xs">{log.ruleApplied}</td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{log.reason}</td>
                                </tr>
                            ))}
                            {safety.safetyLogs.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-6 py-8 text-center text-gray-400">No safety interventions recorded yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminSafety;
