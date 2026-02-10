
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SimulationEngine } from '../services/SimulationEngine';
import { SimulationResult } from '../types';

const AdminSimulation: React.FC = () => {
    const navigate = useNavigate();
    const [isRunning, setIsRunning] = useState(false);
    const [results, setResults] = useState<SimulationResult[]>([]);
    const [simCount, setSimCount] = useState(50); // Default to small batch for demo speed
    const [simDays, setSimDays] = useState(90);

    const handleRunSimulation = async () => {
        setIsRunning(true);
        // Defer to next tick to let UI update
        setTimeout(() => {
            const population = SimulationEngine.generatePopulation(simCount);
            const simResults = SimulationEngine.runStressTest(population, simDays);
            setResults(simResults);
            setIsRunning(false);
        }, 100);
    };

    // --- Analytics Helpers ---

    const getAvgAdherence = (archetype: string) => {
        const subset = results.filter(r => r.user.archetype === archetype);
        if (subset.length === 0) return 0;
        
        let totalAdherence = 0;
        subset.forEach(r => {
            const adherence = r.timeline.reduce((acc, day) => acc + day.adherence, 0) / r.timeline.length;
            totalAdherence += adherence;
        });
        return Math.round((totalAdherence / subset.length) * 100);
    };

    const getAvgPressure = () => {
        if (results.length === 0) return 0;
        const total = results.reduce((acc, r) => acc + r.metrics.interventionPressure, 0);
        return (total / results.length).toFixed(2);
    };

    const getRecoverySuccess = () => {
        if (results.length === 0) return 0;
        const total = results.reduce((acc, r) => acc + r.metrics.recoverySuccessRate, 0);
        return Math.round((total / results.length) * 100);
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white min-h-screen font-display flex flex-col p-8">
            <header className="flex justify-between items-center mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
                <div>
                    <h1 className="text-2xl font-bold font-mono">Behavioral Calibration Lab</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Deterministic Engine Stress Testing</p>
                </div>
                <div className="flex gap-4">
                    <button onClick={() => navigate('/dashboard')} className="text-sm font-bold text-gray-500 hover:text-primary transition-colors">
                        Back to App
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                
                {/* Control Panel */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Simulation Config</h3>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Population Size</label>
                                <select 
                                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2"
                                    value={simCount}
                                    onChange={(e) => setSimCount(Number(e.target.value))}
                                >
                                    <option value={50}>50 Users (Quick)</option>
                                    <option value={500}>500 Users (Standard)</option>
                                    <option value={2000}>2,000 Users (Deep)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Time Horizon</label>
                                <select 
                                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2"
                                    value={simDays}
                                    onChange={(e) => setSimDays(Number(e.target.value))}
                                >
                                    <option value={30}>30 Days</option>
                                    <option value={90}>90 Days</option>
                                    <option value={180}>180 Days</option>
                                </select>
                            </div>
                            
                            <button 
                                onClick={handleRunSimulation}
                                disabled={isRunning}
                                className={`w-full py-3 rounded-xl font-bold text-sm shadow-lg transition-all ${isRunning ? 'bg-gray-200 text-gray-500' : 'bg-primary hover:bg-primary-dark text-[#111812]'}`}
                            >
                                {isRunning ? 'Simulating...' : 'Run Simulation'}
                            </button>
                        </div>
                    </div>

                    {results.length > 0 && (
                        <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                            <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Global Metrics</h3>
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="text-gray-500">Recovery Success</span>
                                        <span className="font-bold">{getRecoverySuccess()}%</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <div className="h-full bg-green-500" style={{width: `${getRecoverySuccess()}%`}}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="text-gray-500">Intervention Pressure</span>
                                        <span className="font-bold">{getAvgPressure()}</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <div className={`h-full ${Number(getAvgPressure()) > 0.4 ? 'bg-red-500' : 'bg-blue-500'}`} style={{width: `${Number(getAvgPressure()) * 100}%`}}></div>
                                    </div>
                                    <p className="text-[10px] text-gray-400 mt-1">Target: &lt; 0.35</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Results Visualization */}
                <div className="lg:col-span-3 flex flex-col gap-6">
                    {results.length === 0 ? (
                        <div className="flex-1 flex items-center justify-center border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl min-h-[400px]">
                            <div className="text-center text-gray-400">
                                <span className="material-symbols-outlined text-4xl mb-2">science</span>
                                <p>Ready to initialize virtual population.</p>
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* Archetype Adherence */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {['HIGH_DISCIPLINE', 'MODERATE', 'IRREGULAR', 'BURNOUT_PRONE'].map(type => (
                                    <div key={type} className="bg-white dark:bg-surface-dark p-4 rounded-2xl border border-gray-100 dark:border-gray-800 text-center">
                                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">{type.replace('_', ' ')}</div>
                                        <div className="text-3xl font-black text-[#111812] dark:text-white">{getAvgAdherence(type)}%</div>
                                        <div className="text-xs text-gray-500">Adherence</div>
                                    </div>
                                ))}
                            </div>

                            {/* Detailed Timeline Visualization (Sample of 5 users) */}
                            <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                                <h3 className="text-sm font-bold uppercase tracking-wider mb-6">Micro-Behavioral Timelines (Sample)</h3>
                                <div className="space-y-6">
                                    {results.slice(0, 5).map((res, idx) => (
                                        <div key={res.user.id} className="flex flex-col gap-2">
                                            <div className="flex justify-between items-end">
                                                <span className="text-xs font-mono text-gray-500">{res.user.archetype}</span>
                                                <span className="text-xs font-bold">{Math.round((res.timeline.filter(t => t.adherence).length / simDays) * 100)}% Comp.</span>
                                            </div>
                                            <div className="flex h-4 w-full gap-[1px]">
                                                {res.timeline.map((day) => {
                                                    let color = 'bg-gray-100 dark:bg-gray-800';
                                                    if (day.adherence) color = 'bg-green-500';
                                                    else if (day.engineOutput.interventionType === 'recovery') color = 'bg-blue-400'; // Intervention offered but missed
                                                    else if (day.stressLoad >= 4) color = 'bg-red-400'; // Stress miss
                                                    else if (day.engineOutput.loadLevel === 'OVERLOAD') color = 'bg-orange-400'; // Overload miss
                                                    
                                                    return (
                                                        <div key={day.day} className={`flex-1 rounded-sm ${color}`} title={`Day ${day.day}: Stress ${day.stressLoad}, Intervention: ${day.engineOutput.interventionType || 'None'}`}></div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 flex gap-4 text-[10px] text-gray-500 justify-center">
                                    <div className="flex items-center gap-1"><div className="w-2 h-2 bg-green-500 rounded-sm"></div>Success</div>
                                    <div className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-400 rounded-sm"></div>Recovery Attempt</div>
                                    <div className="flex items-center gap-1"><div className="w-2 h-2 bg-red-400 rounded-sm"></div>Stress Drop</div>
                                    <div className="flex items-center gap-1"><div className="w-2 h-2 bg-orange-400 rounded-sm"></div>Overload</div>
                                </div>
                            </div>

                            {/* Calibration Recommendation */}
                            <div className="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-2xl border border-blue-100 dark:border-blue-900/30">
                                <h3 className="text-sm font-bold text-blue-800 dark:text-blue-200 uppercase tracking-wider mb-2 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-lg">auto_fix</span>
                                    Calibration Insight
                                </h3>
                                <p className="text-sm text-blue-700 dark:text-blue-300 leading-relaxed">
                                    {Number(getAvgPressure()) > 0.35 
                                        ? "⚠️ System is over-intervening. Consider increasing the cooldown period in `InterventionTimingEngine` or raising the drift threshold."
                                        : "✅ Intervention frequency is within safe limits."}
                                    {getRecoverySuccess() < 40 && (
                                        <span className="block mt-2">⚠️ Recovery protocols are ineffective for Burnout archetypes. Check `CognitiveLoadEngine` suppression logic.</span>
                                    )}
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminSimulation;
