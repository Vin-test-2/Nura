import React from 'react';
import { useNavigate } from 'react-router-dom';

const Diagnostic: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-text-main dark:text-text-main-dark min-h-screen flex items-center justify-center opacity-0 animate-fade-in">
            <div className="glass-panel p-10 rounded-3xl text-center max-w-lg mx-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <span className="material-symbols-outlined text-primary text-3xl">science</span>
                </div>
                <h1 className="text-2xl font-bold mb-4">Deep Diagnostic</h1>
                <p className="text-text-main/60 dark:text-white/60 mb-8 leading-relaxed">
                    This step will dive deeper into your biometrics and lifestyle data.
                    <br/><br/>
                    <span className="text-xs uppercase tracking-widest font-bold opacity-70">Coming Next Stage</span>
                </p>
                <button 
                    onClick={() => navigate('/dashboard')}
                    className="btn-premium px-8 py-3 rounded-xl bg-primary text-[#111812] font-bold shadow-glow"
                >
                    Return to Dashboard
                </button>
            </div>
        </div>
    );
};

export default Diagnostic;