
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Login: React.FC = () => {
    const { importData } = useApp();
    const navigate = useNavigate();
    const [isImporting, setIsImporting] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            handleImport();
        }
    };

    const handleImport = async () => {
        setIsImporting(true);
        // importData inside AppContext already has a simulated delay, so we just await it
        const success = await importData();
        if (success) {
            navigate('/restore-success');
        } else {
            setIsImporting(false);
        }
    };

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-text-main dark:text-text-main-dark transition-colors duration-200 min-h-screen flex flex-col opacity-0 animate-fade-in">
            <div className="fixed inset-0 bg-hero-gradient dark:bg-hero-gradient-dark -z-10"></div>
            <div className="fixed top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none animate-pulse duration-[8000ms]"></div>
            
            <header className="w-full absolute top-0 z-50 p-6">
                <div className="mx-auto max-w-7xl flex items-center justify-between">
                    <div className="flex items-center gap-3 text-text-main dark:text-white group cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/')}>
                        <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                    </div>
                    <a className="text-sm font-medium text-text-main/60 dark:text-white/60 hover:text-text-main dark:hover:text-white transition-colors" href="#">Help & Support</a>
                </div>
            </header>
            <main className="flex-grow flex items-center justify-center p-4 py-24 relative overflow-hidden">
                <div className="relative w-full max-w-[520px] bg-white dark:bg-[#122116] rounded-[32px] shadow-2xl p-8 md:p-12 z-10 border border-white/60 dark:border-white/5 backdrop-blur-sm opacity-0 animate-fade-in-up animate-delay-100">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl md:text-4xl font-black text-text-main dark:text-white mb-3 tracking-tight">Welcome Back</h1>
                        <p className="text-text-main/60 dark:text-white/60 leading-relaxed max-w-sm mx-auto text-balance">
                            Upload your history file to restore your progress and guidance.
                        </p>
                    </div>
                    <label 
                        className={`relative flex flex-col items-center justify-center w-full h-72 border-2 border-dashed rounded-3xl cursor-pointer transition-all duration-300 group overflow-hidden mb-8 ${isImporting ? 'opacity-50 pointer-events-none' : ''} ${isDragging ? 'border-primary bg-primary/10 scale-[1.02]' : 'border-primary/40 dark:border-primary/20 bg-primary/5 hover:bg-primary/10 hover:border-primary'}`}
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={(e) => { e.preventDefault(); setIsDragging(false); }}
                    >
                        <input type="file" className="hidden" accept=".health" onChange={handleFileChange} />
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/5 to-transparent translate-y-full group-hover:translate-y-[-100%] transition-transform duration-1000 ease-in-out"></div>
                        <div className="relative z-10 flex flex-col items-center gap-5 p-6 text-center transform transition-transform duration-300 group-hover:scale-[1.02]">
                            <div className="w-20 h-20 rounded-full bg-white dark:bg-[#0c180e] flex items-center justify-center shadow-lg border border-primary/10 group-hover:shadow-glow group-hover:border-primary/30 transition-all duration-300">
                                {isImporting ? (
                                    <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
                                ) : (
                                    <span className="material-symbols-outlined text-5xl text-primary">cloud_upload</span>
                                )}
                            </div>
                            <div className="space-y-1">
                                <p className="text-lg font-bold text-text-main dark:text-white group-hover:text-primary transition-colors">
                                    {isImporting ? 'Importing...' : 'Click to upload file'}
                                </p>
                                <p className="text-sm text-text-main/50 dark:text-white/40 font-mono bg-white/50 dark:bg-black/20 px-3 py-1 rounded-full">Select your .health history file</p>
                            </div>
                        </div>
                    </label>
                    <div className="flex flex-col gap-6">
                        <button 
                            onClick={handleImport}
                            disabled={isImporting}
                            className="btn-premium w-full flex items-center justify-center h-14 rounded-full bg-primary text-[#111812] font-bold text-lg shadow-glow"
                        >
                           {isImporting ? 'Processing...' : 'Import & Continue'}
                        </button>
                        <div className="text-center">
                            <Link to="/start" className="inline-flex items-center gap-1.5 text-sm font-medium text-text-main/50 dark:text-white/50 hover:text-text-main dark:hover:text-white transition-colors group">
                                Not returning? 
                                <span className="text-text-main dark:text-white underline decoration-primary/50 decoration-2 underline-offset-4 group-hover:decoration-primary transition-all">Start Fresh</span>
                            </Link>
                        </div>
                    </div>
                    <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/5 flex justify-center items-center gap-2 text-xs text-text-main/40 dark:text-white/30">
                        <span className="material-symbols-outlined text-sm">encrypted</span>
                        <span>Zero-knowledge local encryption</span>
                    </div>
                </div>
            </main>
            <footer className="w-full py-6 px-6 bg-white/50 dark:bg-black/50 backdrop-blur-md border-t border-gray-200/50 dark:border-white/5 z-20">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left">
                    <span className="material-symbols-outlined text-gray-400 dark:text-gray-600">medical_information</span>
                    <p className="text-[11px] md:text-xs text-text-main/40 dark:text-white/30 leading-relaxed max-w-2xl text-balance text-center">
                        <strong>Medical Safety Disclaimer:</strong> This application generates guidance based on general research and user input. It is not a medical device and does not provide medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider before making decisions about your health.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Login;
