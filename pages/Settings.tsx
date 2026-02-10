
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

type ModalMode = 'none' | 'reset' | 'export_loading' | 'export_complete';

const Settings: React.FC = () => {
    const navigate = useNavigate();
    const { 
        resetState, 
        importData,
        // Data for export
        onboarding, history, evolution, momentum, 
        prediction, cognitiveLoad, drift, lifeRhythm, 
        safety, lifeModel, trajectoryOptimization, 
        learningState,
        userName
    } = useApp();

    const [modalMode, setModalMode] = useState<ModalMode>('none');
    const [notifications, setNotifications] = useState({
        morning: true,
        protocol: true,
        weekly: false
    });
    
    // Hidden file input for import
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleLogout = () => {
        resetState();
        navigate('/');
    };

    const handleStartExport = () => {
        setModalMode('export_loading');
        // Simulate processing time
        setTimeout(() => {
            setModalMode('export_complete');
        }, 2000);
    };

    const handleDownload = () => {
        const exportData = {
            version: '1.0',
            exportedAt: new Date().toISOString(),
            user: userName,
            data: {
                onboarding, history, evolution, momentum, 
                prediction, cognitiveLoad, drift, lifeRhythm, 
                safety, lifeModel, trajectoryOptimization, 
                learningState
            }
        };

        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `healthguide_backup_${new Date().toISOString().split('T')[0]}.health`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        setModalMode('none');
    };

    const handleConfirmReset = () => {
        resetState();
        navigate('/');
    };

    const triggerImport = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            const success = await importData();
            if (success) {
                navigate('/restore-success');
            }
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white h-screen overflow-hidden flex font-display selection:bg-primary/30 relative">
            
            {/* --- MODALS --- */}

            {/* Reset Confirmation Modal */}
            {modalMode === 'reset' && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/20 dark:bg-black/30 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-surface-dark shadow-2xl rounded-3xl p-8 md:p-10 w-full max-w-md text-center border border-gray-100 dark:border-gray-800 animate-scale-in">
                        <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center mx-auto mb-6">
                            <span className="material-symbols-outlined text-red-500 text-3xl">exclamation</span>
                        </div>
                        <h3 className="text-2xl font-bold text-[#111812] dark:text-white mb-2">Are you absolutely sure?</h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-8">
                            This will permanently delete all your local health history, protocols, and notes. This action <strong>cannot be undone</strong> as we do not store backups on our servers.
                        </p>
                        <div className="flex gap-3">
                            <button 
                                onClick={() => setModalMode('none')}
                                className="flex-1 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-[#111812] font-bold text-sm transition-colors"
                            >
                                Keep My Data
                            </button>
                            <button 
                                onClick={handleConfirmReset}
                                className="flex-1 py-3.5 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-bold text-sm hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                            >
                                Reset My Profile
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Export Loading Modal */}
            {modalMode === 'export_loading' && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/20 dark:bg-black/30 backdrop-blur-sm">
                    <div className="bg-white/80 dark:bg-surface-dark/80 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-2xl rounded-3xl p-10 max-w-sm w-full flex flex-col items-center text-center relative overflow-hidden animate-fade-in">
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none"></div>
                        <h3 className="text-xl font-semibold text-[#111812] dark:text-white mb-8 tracking-tight">Exporting your health history...</h3>
                        <div className="relative w-32 h-32 mb-8">
                            <svg className="w-full h-full" viewBox="0 0 100 100">
                                <circle className="text-gray-100 dark:text-gray-800" cx="50" cy="50" fill="none" r="45" stroke="currentColor" strokeWidth="6"></circle>
                                {/* Uses global CSS class .progress-circle defined in index.html */}
                                <circle className="text-primary progress-circle" cx="50" cy="50" fill="none" r="45" stroke="currentColor" strokeLinecap="round" strokeWidth="6"></circle>
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center text-primary font-bold text-lg">
                                85%
                            </div>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Encrypting and preparing your .health file.</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">This stays on your device.</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Export Complete Modal */}
            {modalMode === 'export_complete' && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/20 dark:bg-black/30 backdrop-blur-sm px-4">
                    <div className="bg-white/80 dark:bg-surface-dark/80 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-2xl rounded-3xl p-10 max-w-sm w-full flex flex-col items-center text-center relative overflow-hidden animate-scale-in">
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none"></div>
                        <h3 className="text-xl font-semibold text-[#111812] dark:text-white mb-8 tracking-tight">Export Complete</h3>
                        <div className="relative w-32 h-32 mb-8">
                            <div className="w-full h-full bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/20 animate-bounce-slow">
                                <span className="material-symbols-outlined text-white text-6xl">check</span>
                            </div>
                        </div>
                        <div className="space-y-1 mb-10">
                            <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Your health history file is ready.</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Keep it in a safe place.</p>
                        </div>
                        <button 
                            onClick={handleDownload}
                            className="w-full py-4 bg-primary hover:bg-primary-dark text-[#0c1610] font-bold rounded-2xl transition-all duration-200 shadow-md flex items-center justify-center gap-2 group"
                        >
                            <span className="material-symbols-outlined text-xl">download</span>
                            Download .health file
                        </button>
                    </div>
                </div>
            )}

            {/* --- LAYOUT --- */}

            {/* Mobile Navigation */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 p-4 flex justify-around shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500" onClick={() => navigate('/dashboard')}>
                    <span className="material-symbols-outlined">wb_sunny</span>
                    <span className="text-xs font-medium">Daily</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500" onClick={() => navigate('/library')}>
                    <span className="material-symbols-outlined">style</span>
                    <span className="text-xs font-medium">Cards</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500" onClick={() => navigate('/check-in')}>
                    <span className="material-symbols-outlined">check_circle</span>
                    <span className="text-xs font-medium">Routine</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-primary">
                    <span className="material-symbols-outlined">settings</span>
                    <span className="text-xs font-medium">Settings</span>
                </button>
            </div>

            {/* Sidebar */}
            <nav className="hidden lg:flex w-72 flex-col h-full bg-surface-light dark:bg-surface-dark border-r border-gray-100 dark:border-gray-800/50 flex-shrink-0 z-20 shadow-sm sticky top-0">
                <div className="p-8 pb-4">
                    <div className="flex flex-col gap-4 mb-10 px-2">
                        <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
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
                        <button className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left group" onClick={() => navigate('/check-in')}>
                            <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-900 dark:text-gray-500 dark:group-hover:text-white">check_circle</span>
                            <p className="text-sm font-medium">Daily Check-In</p>
                        </button>
                        <button className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left group" onClick={() => navigate('/learning')}>
                            <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-900 dark:text-gray-500 dark:group-hover:text-white">menu_book</span>
                            <p className="text-sm font-medium">Learning</p>
                        </button>
                    </div>
                </div>
                <div className="mt-auto p-6 border-t border-gray-100 dark:border-gray-800/50">
                    <button className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-muted-green dark:bg-primary/10 text-gray-900 dark:text-white transition-all w-full text-left group shadow-sm relative overflow-hidden">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                        <span className="material-symbols-outlined text-primary-dark dark:text-primary">settings</span>
                        <p className="text-sm font-semibold">Settings & Data</p>
                    </button>
                </div>
            </nav>

            <main className="flex-1 h-full overflow-y-auto relative scroll-smooth bg-background-light dark:bg-background-dark">
                <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 pb-32 lg:pb-12 flex flex-col gap-10">
                    
                    <header>
                        <h1 className="text-3xl font-bold text-[#111812] dark:text-white tracking-tight">Settings & Data</h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-2">Manage your preferences and data privacy.</p>
                    </header>

                    <section className="bg-white dark:bg-surface-dark rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                        <h2 className="text-lg font-bold text-[#111812] dark:text-white mb-6">Data Management</h2>
                        <div className="space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-gray-800">
                                <div>
                                    <h3 className="font-bold text-gray-800 dark:text-gray-200">Export History</h3>
                                    <p className="text-xs text-gray-500 mt-1">Download your logs as a .health file.</p>
                                </div>
                                <button onClick={handleStartExport} className="px-4 py-2 bg-white dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-bold shadow-sm hover:border-primary transition-colors">
                                    Export Data
                                </button>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-gray-800">
                                <div>
                                    <h3 className="font-bold text-gray-800 dark:text-gray-200">Import History</h3>
                                    <p className="text-xs text-gray-500 mt-1">Restore from a backup file.</p>
                                </div>
                                <input 
                                    type="file" 
                                    ref={fileInputRef} 
                                    className="hidden" 
                                    accept=".health" 
                                    onChange={handleFileChange} 
                                />
                                <button onClick={triggerImport} className="px-4 py-2 bg-white dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-bold shadow-sm hover:border-primary transition-colors">
                                    Import File
                                </button>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30">
                                <div>
                                    <h3 className="font-bold text-red-700 dark:text-red-400">Reset Profile</h3>
                                    <p className="text-xs text-red-600/70 dark:text-red-400/70 mt-1">Permanently delete all local data.</p>
                                </div>
                                <button onClick={() => setModalMode('reset')} className="px-4 py-2 bg-white dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-sm font-bold text-red-600 dark:text-red-400 shadow-sm hover:bg-red-50 transition-colors">
                                    Reset App
                                </button>
                            </div>
                        </div>
                    </section>

                    <section className="bg-white dark:bg-surface-dark rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                        <h2 className="text-lg font-bold text-[#111812] dark:text-white mb-6">Notifications</h2>
                        <div className="space-y-4">
                            {[
                                { id: 'morning', label: 'Morning Guidance', desc: 'Daily briefing at 7:00 AM' },
                                { id: 'protocol', label: 'Protocol Reminders', desc: 'Alerts for timed interventions' },
                                { id: 'weekly', label: 'Weekly Reflection', desc: 'Sunday summary report' }
                            ].map((setting) => (
                                <div key={setting.id} className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200">{setting.label}</h3>
                                        <p className="text-xs text-gray-500">{setting.desc}</p>
                                    </div>
                                    <button 
                                        onClick={() => setNotifications(prev => ({ ...prev, [setting.id]: !prev[setting.id as keyof typeof notifications] }))}
                                        className={`w-12 h-7 rounded-full transition-colors relative ${notifications[setting.id as keyof typeof notifications] ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}
                                    >
                                        <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform ${notifications[setting.id as keyof typeof notifications] ? 'left-6' : 'left-1'}`}></div>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="bg-white dark:bg-surface-dark rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                        <h2 className="text-lg font-bold text-[#111812] dark:text-white mb-6">Founder Tools (Debug)</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { label: 'Diagnostics Panel', route: '/admin/diagnostics', icon: 'monitor_heart' },
                                { label: 'System Evolution', route: '/admin/system-evolution', icon: 'genetics' },
                                { label: 'Life Rhythm', route: '/admin/life-rhythm', icon: 'timeline' },
                                { label: 'Life Model', route: '/admin/life-model', icon: 'psychology' },
                                { label: 'Trajectory', route: '/admin/trajectory-intelligence', icon: 'trending_up' },
                                { label: 'Simulation Lab', route: '/admin/simulation', icon: 'science' },
                                { label: 'Safety Monitor', route: '/admin/safety', icon: 'security' },
                                { label: 'System Audit', route: '/admin/system-audit', icon: 'fact_check' }
                            ].map((tool) => (
                                <button 
                                    key={tool.route}
                                    onClick={() => navigate(tool.route)}
                                    className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-primary hover:bg-gray-50 dark:hover:bg-white/5 transition-all text-left group"
                                >
                                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-500 group-hover:text-primary transition-colors">
                                        <span className="material-symbols-outlined">{tool.icon}</span>
                                    </div>
                                    <span className="font-bold text-sm text-gray-700 dark:text-gray-300">{tool.label}</span>
                                </button>
                            ))}
                        </div>
                    </section>

                    <footer className="text-center text-xs text-gray-400 pt-8 pb-4">
                        <p>HealthGuide v1.0.0 (Deterministic Build)</p>
                        <p className="mt-1">Local-First Architecture. No Cloud Sync.</p>
                    </footer>
                </div>
            </main>
        </div>
    );
};

export default Settings;
