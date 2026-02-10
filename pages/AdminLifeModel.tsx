
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const AdminLifeModel: React.FC = () => {
    const navigate = useNavigate();
    const { lifeModel } = useApp();

    const getDomainColor = (status: string) => {
        switch (status) {
            case 'OPTIMIZED': return 'text-green-600 bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800';
            case 'STABLE': return 'text-blue-600 bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800';
            case 'STRAINED': return 'text-orange-600 bg-orange-50 dark:bg-orange-900/30 border-orange-200 dark:border-orange-800';
            case 'DEFICIT': return 'text-red-600 bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800';
            default: return 'text-gray-600';
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white min-h-screen font-display flex flex-col p-8">
            <header className="flex justify-between items-center mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
                <div>
                    <h1 className="text-2xl font-bold font-mono">Cross-Domain Life Model</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Holistic User State & Priority Resolver</p>
                </div>
                <button onClick={() => navigate('/dashboard')} className="text-sm font-bold text-gray-500 hover:text-primary transition-colors">
                    Back to App
                </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                
                {/* Active Priority Card */}
                <div className="lg:col-span-2 bg-white dark:bg-surface-dark p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-2">Active Strategic Priority</h2>
                            <div className="text-3xl font-black text-[#111812] dark:text-white tracking-tight">
                                {lifeModel.currentPriority.replace('_', ' ')}
                            </div>
                        </div>
                        <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-500">
                            <span className="material-symbols-outlined text-4xl">
                                {lifeModel.currentPriority.includes('RECOVERY') ? 'healing' : 
                                 lifeModel.currentPriority.includes('PERFORMANCE') ? 'bolt' : 
                                 lifeModel.currentPriority.includes('SLEEP') ? 'bedtime' : 'balance'}
                            </span>
                        </div>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-gray-800 h-1 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 w-full animate-pulse"></div>
                    </div>
                    <p className="text-sm text-gray-500 mt-4">
                        The engine is currently optimizing recommendations for this outcome above all others.
                    </p>
                </div>

                {/* Behavioral Capacity */}
                <div className="bg-white dark:bg-surface-dark p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center justify-center text-center">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-4">Behavioral Capacity</h2>
                    <div className="relative w-32 h-32 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-100 dark:text-gray-800" />
                            <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="377" strokeDashoffset={377 - (377 * lifeModel.capacityScore) / 100} className="text-primary transition-all duration-1000 ease-out" />
                        </svg>
                        <span className="absolute text-4xl font-black">{lifeModel.capacityScore}</span>
                    </div>
                    <p className="text-sm font-bold mt-4 text-gray-600 dark:text-gray-300">
                        {lifeModel.capacityScore > 80 ? 'High Bandwidth' : lifeModel.capacityScore > 40 ? 'Moderate Load' : 'Critical Load'}
                    </p>
                </div>
            </div>

            {/* Domain States Grid */}
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Domain Status Matrix</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Sleep', state: lifeModel.sleepState, icon: 'bedtime' },
                    { label: 'Stress', state: lifeModel.stressState, icon: 'psychology' },
                    { label: 'Energy', state: lifeModel.energyState, icon: 'bolt' },
                    { label: 'Recovery', state: lifeModel.recoveryState, icon: 'monitor_heart' }
                ].map((domain) => (
                    <div key={domain.label} className={`p-6 rounded-2xl border ${getDomainColor(domain.state)} flex flex-col items-center text-center gap-3 transition-all`}>
                        <span className="material-symbols-outlined text-3xl">{domain.icon}</span>
                        <div>
                            <div className="text-xs font-bold opacity-70 uppercase tracking-wider">{domain.label}</div>
                            <div className="text-lg font-black">{domain.state}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminLifeModel;
