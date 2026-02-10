
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { EngineAuditService } from '../services/EngineAuditService';

interface AuditResult {
    logs: any[];
    score: number;
}

const AdminSystemAudit: React.FC = () => {
    const navigate = useNavigate();
    const appState = useApp(); // Get full state
    const [result, setResult] = useState<AuditResult | null>(null);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        runAudit();
    }, []);

    const runAudit = () => {
        setIsRunning(true);
        setTimeout(() => {
            const res = EngineAuditService.runFullAudit(appState);
            setResult(res);
            setIsRunning(false);
        }, 600); // Simulate processing visual
    };

    const getStatusColor = (status: string) => {
        if (status === 'PASS') return 'text-green-500 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
        if (status === 'WARN') return 'text-orange-500 bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800';
        return 'text-red-500 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white min-h-screen font-display flex flex-col p-8">
            <header className="flex justify-between items-center mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
                <div>
                    <h1 className="text-2xl font-bold font-mono text-blue-600">System Integration Audit</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Deterministic Engine Integrity & Health Check</p>
                </div>
                <div className="flex gap-3">
                    <button onClick={runAudit} className="px-4 py-2 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-bold shadow-sm hover:bg-gray-50 dark:hover:bg-white/5 flex items-center gap-2">
                        <span className={`material-symbols-outlined text-sm ${isRunning ? 'animate-spin' : ''}`}>refresh</span>
                        Run Audit
                    </button>
                    <button onClick={() => navigate('/dashboard')} className="text-sm font-bold text-gray-500 hover:text-primary transition-colors px-4 py-2">
                        Back to App
                    </button>
                </div>
            </header>

            {/* Health Score */}
            <div className="mb-8">
                <div className="bg-white dark:bg-surface-dark p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                    <div>
                        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-1">System Reliability Score</h2>
                        <div className="flex items-baseline gap-2">
                            <span className={`text-5xl font-black ${result?.score === 100 ? 'text-green-500' : result?.score && result.score > 80 ? 'text-blue-500' : 'text-red-500'}`}>
                                {result ? result.score : '--'}%
                            </span>
                            <span className="text-sm text-gray-500">Integrity Verified</span>
                        </div>
                    </div>
                    <div className="flex gap-8">
                        <div className="text-center">
                            <span className="block text-2xl font-bold">{result?.logs.filter(l => l.status === 'PASS').length || 0}</span>
                            <span className="text-xs text-green-500 font-bold uppercase">Passed</span>
                        </div>
                        <div className="text-center">
                            <span className="block text-2xl font-bold">{result?.logs.filter(l => l.status === 'WARN').length || 0}</span>
                            <span className="text-xs text-orange-500 font-bold uppercase">Warnings</span>
                        </div>
                        <div className="text-center">
                            <span className="block text-2xl font-bold">{result?.logs.filter(l => l.status === 'FAIL').length || 0}</span>
                            <span className="text-xs text-red-500 font-bold uppercase">Failures</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Logs */}
            <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/5 flex justify-between items-center">
                    <h2 className="text-xs uppercase font-bold text-gray-400 tracking-wider">Detailed Audit Log</h2>
                    <span className="text-xs font-mono text-gray-400">{new Date().toISOString()}</span>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-500 uppercase bg-gray-50 dark:bg-white/5">
                            <tr>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Engine Layer</th>
                                <th className="px-6 py-3">Message</th>
                                <th className="px-6 py-3">Timestamp</th>
                            </tr>
                        </thead>
                        <tbody>
                            {result?.logs.map((log, i) => (
                                <tr key={i} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold border ${getStatusColor(log.status)}`}>
                                            {log.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-mono font-bold text-xs">{log.engine}</td>
                                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{log.message}</td>
                                    <td className="px-6 py-4 font-mono text-xs text-gray-400">{new Date(log.timestamp).toLocaleTimeString()}</td>
                                </tr>
                            ))}
                            {(!result || result.logs.length === 0) && (
                                <tr>
                                    <td colSpan={4} className="px-6 py-8 text-center text-gray-400">Initialize audit to see logs.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminSystemAudit;
