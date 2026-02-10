import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { RuleEffectivenessMetric } from '../types';

const AdminSystemEvolution: React.FC = () => {
    const navigate = useNavigate();
    const { systemEvolution } = useApp();
    const { ruleMetrics, recommendations, performanceLogs } = systemEvolution;

    const getImpactColor = (category: string) => {
        switch (category) {
            case 'HIGH_IMPACT': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            case 'STABILIZATION': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            case 'LOW_ENGAGEMENT': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
            case 'OVERLOAD_RISK': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            default: return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white min-h-screen font-display flex flex-col p-8">
            <header className="flex justify-between items-center mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
                <div>
                    <h1 className="text-2xl font-bold font-mono text-purple-600">Founder Intelligence Engine</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">System Performance & Evolutionary Suggestions</p>
                </div>
                <div className="flex gap-4">
                    <div className="text-right">
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Data Points</p>
                        <p className="font-mono font-bold">{performanceLogs.length}</p>
                    </div>
                    <button onClick={() => navigate('/dashboard')} className="text-sm font-bold text-gray-500 hover:text-primary transition-colors">
                        Back to App
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Evolution Queue (Recommendations) */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 h-full">
                        <h2 className="text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-yellow-500">lightbulb</span>
                            Evolution Recommendations
                        </h2>
                        {recommendations.length === 0 ? (
                            <div className="text-center py-10 text-gray-400">
                                <p>No suggestions generated yet.</p>
                                <p className="text-xs mt-2">Engine needs more interaction data.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {recommendations.map(rec => (
                                    <div key={rec.id} className="p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-gray-700">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-xs font-mono font-bold text-gray-500">{rec.ruleId}</span>
                                            <span className="text-[10px] font-bold bg-purple-100 text-purple-700 px-2 py-0.5 rounded">{rec.confidence}% Conf</span>
                                        </div>
                                        <p className="text-xs font-bold text-red-500 mb-1">Issue: {rec.issueDetected}</p>
                                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200 mb-3">{rec.suggestion}</p>
                                        <div className="flex gap-2">
                                            <button className="flex-1 py-1.5 text-xs font-bold bg-white dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-white/10 transition-colors">Dismiss</button>
                                            <button className="flex-1 py-1.5 text-xs font-bold bg-primary/10 text-primary-dark dark:text-primary rounded hover:bg-primary/20 transition-colors">Review</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Rule Performance Matrix */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/5">
                            <h2 className="text-sm font-bold uppercase tracking-wider">Rule Effectiveness Matrix</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-gray-500 uppercase bg-gray-50 dark:bg-white/5">
                                    <tr>
                                        <th className="px-6 py-3">Rule ID</th>
                                        <th className="px-6 py-3">Triggers</th>
                                        <th className="px-6 py-3">Acceptance</th>
                                        <th className="px-6 py-3">Load Cost</th>
                                        <th className="px-6 py-3">Classification</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Object.values(ruleMetrics).map((metric: RuleEffectivenessMetric) => (
                                        <tr key={metric.ruleId} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                            <td className="px-6 py-4 font-mono text-xs">{metric.ruleId}</td>
                                            <td className="px-6 py-4">{metric.triggerCount}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                                        <div className={`h-full rounded-full ${metric.acceptanceRate > 0.7 ? 'bg-green-500' : metric.acceptanceRate < 0.3 ? 'bg-red-500' : 'bg-blue-500'}`} style={{width: `${metric.acceptanceRate * 100}%`}}></div>
                                                    </div>
                                                    <span className="text-xs font-mono">{(metric.acceptanceRate * 100).toFixed(0)}%</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-mono">{metric.cognitiveCost.toFixed(1)}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${getImpactColor(metric.category)}`}>
                                                    {metric.category.replace('_', ' ')}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                    {Object.keys(ruleMetrics).length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-8 text-center text-gray-400">No rule data available yet.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminSystemEvolution;