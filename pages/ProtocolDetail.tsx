
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PRACTICES } from '../data/knowledgeBase';
import { TIMING_RULES } from '../data/timingRules';

const ProtocolDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { toggleProtocol, isProtocolActive, logPractice } = useApp();
    const [showSuccessToast, setShowSuccessToast] = useState(false);
    const [isActivating, setIsActivating] = useState(false);

    const practice = id ? PRACTICES[id] : null;
    const timingRule = id ? TIMING_RULES[id] : null;
    
    if (!practice) {
        return (
            <div className="flex items-center justify-center h-screen bg-background-light dark:bg-background-dark text-text-main dark:text-white">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Protocol Not Found</h2>
                    <button onClick={() => navigate('/library')} className="text-primary hover:underline">Back to Library</button>
                </div>
            </div>
        );
    }

    const isActive = isProtocolActive(practice.id);

    const handleTogglePlan = () => {
        if (!isActive) {
            setIsActivating(true);
            setTimeout(() => {
                setIsActivating(false);
                toggleProtocol(practice.id);
                setShowSuccessToast(true);
                setTimeout(() => setShowSuccessToast(false), 3000);
            }, 1000);
        } else {
            toggleProtocol(practice.id);
        }
    };

    const handleComplete = () => {
        logPractice({
            practiceId: practice.id,
            status: 'completed'
        });
        navigate('/dashboard');
    };

    // Timeline Helper
    const TimelineScrubber = () => {
        const phases = ['Morning', 'Midday', 'Afternoon', 'Evening'];
        const activePhase = timingRule?.preferredPhase[0] || 'morning';
        
        const getPhaseIndex = (p: string) => {
            if (p === 'dip') return 2; // Map 'dip' to Afternoon visually
            return phases.findIndex(ph => ph.toLowerCase() === p);
        };

        const activeIndex = getPhaseIndex(activePhase);

        return (
            <div className="w-full py-6 px-4 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5 mb-8">
                <div className="flex justify-between items-center text-xs font-bold uppercase text-gray-400 mb-2 px-2">
                    {phases.map((p, i) => (
                        <span key={p} className={i === activeIndex ? 'text-primary' : ''}>{p}</span>
                    ))}
                </div>
                <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full w-full">
                    {/* Active Zone Highlight */}
                    <div 
                        className="absolute h-full bg-primary/30 rounded-full" 
                        style={{
                            left: `${(activeIndex / 3) * 100}%`, 
                            width: '25%'
                        }}
                    ></div>
                    {/* Pin */}
                    <div 
                        className="absolute w-4 h-4 bg-primary border-2 border-white dark:border-surface-dark rounded-full top-1/2 -translate-y-1/2 shadow-sm transition-all duration-500 ease-out"
                        style={{left: `calc(${(activeIndex / 3) * 100}% + 12.5% - 8px)`}}
                    ></div>
                </div>
                <p className="text-center text-xs text-gray-500 mt-3 font-medium">
                    Recommended Window: <span className="text-primary font-bold">{activePhase.charAt(0).toUpperCase() + activePhase.slice(1)}</span>
                </p>
            </div>
        );
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-text-main dark:text-white antialiased selection:bg-primary/30 relative min-h-screen flex flex-col">
            
            {/* Toast Notification */}
            {showSuccessToast && (
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[60] w-full max-w-md px-4 pointer-events-none">
                    <div className="animate-float-up flex items-center gap-4 bg-white/90 dark:bg-[#1a2e1d]/90 backdrop-blur-xl border border-primary/20 p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] shadow-primary/10 ring-1 ring-primary/30">
                        <div className="flex-shrink-0 size-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="material-symbols-outlined filled text-primary">check</span>
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold text-text-main dark:text-white text-sm">Protocol Added</h4>
                            <p className="text-xs text-text-secondary dark:text-gray-400">{practice.title} added to your Daily Plan</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5ece6] bg-white/90 backdrop-blur-md px-4 lg:px-10 py-3 dark:border-[#2a4030] dark:bg-[#102213]/90">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-4 text-text-main dark:text-white cursor-pointer" onClick={() => navigate('/dashboard')}>
                        <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                    </div>
                </div>
                <div className="flex flex-1 justify-end gap-6 items-center">
                    <label className="hidden sm:flex flex-col min-w-40 h-10 max-w-64">
                        <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-[#f0f4f1] dark:bg-[#1a2e1d] transition-colors focus-within:ring-2 focus-within:ring-primary/50">
                            <div className="text-text-secondary dark:text-gray-400 flex border-none items-center justify-center pl-4 rounded-l-lg border-r-0">
                                <span className="material-symbols-outlined text-[20px]">search</span>
                            </div>
                            <input className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-main dark:text-white bg-transparent focus:outline-0 border-none h-full placeholder:text-text-secondary dark:placeholder:text-gray-500 px-3 text-sm font-normal leading-normal" placeholder="Search protocols..." />
                        </div>
                    </label>
                    <div className="bg-center bg-no-repeat bg-cover rounded-full size-10 border-2 border-white dark:border-[#2a4030] shadow-sm cursor-pointer" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80")'}}></div>
                </div>
            </header>

            <div className="flex flex-1">
                {/* Mobile Navigation */}
                <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 p-4 flex justify-around shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                    <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500" onClick={() => navigate('/dashboard')}>
                        <span className="material-symbols-outlined">wb_sunny</span>
                        <span className="text-xs font-medium">Daily</span>
                    </button>
                    <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500" onClick={() => navigate('/check-in')}>
                        <span className="material-symbols-outlined">check_circle</span>
                        <span className="text-xs font-medium">Routine</span>
                    </button>
                    <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500">
                        <span className="material-symbols-outlined">menu</span>
                        <span className="text-xs font-medium">Menu</span>
                    </button>
                </div>

                {/* Sidebar */}
                <nav className="hidden lg:flex w-72 flex-col h-full bg-surface-light dark:bg-surface-dark border-r border-gray-100 dark:border-gray-800/50 flex-shrink-0 z-20 shadow-sm sticky top-[73px] h-[calc(100vh-73px)]">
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
                            <button className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left group">
                                <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-900 dark:text-gray-500 dark:group-hover:text-white">menu_book</span>
                                <p className="text-sm font-medium">Learning</p>
                            </button>
                        </div>
                    </div>
                </nav>

                <main className="layout-container flex h-full grow flex-col pb-20 w-full">
                    <div className="px-6 md:px-10 lg:px-16 flex flex-1 justify-center py-8">
                        <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
                            <div className="flex flex-col gap-4 mb-8">
                                <nav aria-label="Breadcrumb" className="flex">
                                    <ol className="inline-flex items-center space-x-1 md:space-x-2 text-sm text-text-secondary dark:text-gray-400">
                                        <li>
                                            <a onClick={() => navigate('/library')} className="hover:text-primary transition-colors cursor-pointer">Library</a>
                                        </li>
                                        <li><span className="material-symbols-outlined text-sm">chevron_right</span></li>
                                        <li>
                                            <a className="hover:text-primary transition-colors cursor-pointer">{practice.category}</a>
                                        </li>
                                        <li><span className="material-symbols-outlined text-sm">chevron_right</span></li>
                                        <li className="font-medium text-text-main dark:text-white truncate">{practice.title}</li>
                                    </ol>
                                </nav>
                                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                                    <h1 className="text-text-main dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight">{practice.title}</h1>
                                    <div className="flex items-center gap-2">
                                        <span className="bg-[#f0f4f1] dark:bg-[#2a4030] text-text-secondary dark:text-gray-300 px-3 py-1 rounded-full text-xs font-bold">{practice.durationMinutes} Mins</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className={`w-full aspect-video md:aspect-[21/9] bg-center bg-no-repeat bg-cover rounded-2xl overflow-hidden shadow-sm relative mb-8 group transition-all ${isActivating ? 'ring-4 ring-primary ring-opacity-50' : ''}`} style={{backgroundImage: `url("${practice.bgImage}")`}}>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                {isActivating && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-sweep"></div>}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pb-8 border-b border-[#e5ece6] dark:border-[#2a4030]">
                                <button 
                                    onClick={handleTogglePlan}
                                    disabled={isActive}
                                    className={`relative overflow-hidden flex-1 font-bold py-3 px-6 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 text-lg ${isActive ? 'bg-transparent border-2 border-primary text-primary cursor-default' : 'bg-primary hover:bg-green-400 text-[#102213] shadow-green-500/20 hover:shadow-green-500/30 active:scale-95'}`}
                                >
                                    {isActivating && (
                                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                                    )}
                                    <span className={`material-symbols-outlined ${isActive ? 'filled' : 'filled'}`}>{isActive ? 'check_circle' : 'add_circle'}</span>
                                    {isActive ? 'Added to My Plan' : 'Add to My Plan'}
                                </button>
                                <button 
                                    onClick={handleComplete}
                                    className="flex-1 bg-white dark:bg-[#1a2e1d] border border-[#e5ece6] dark:border-[#2a4030] hover:border-primary/50 text-text-main dark:text-white font-semibold py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 text-lg group active:scale-95"
                                >
                                    <span className="material-symbols-outlined text-text-secondary dark:text-gray-400 group-hover:text-primary transition-colors">check_circle</span>
                                    Mark as Complete
                                </button>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
                                <div className="lg:col-span-12 flex flex-col gap-10">
                                    {/* Timeline Visualizer */}
                                    <TimelineScrubber />

                                    <section>
                                        <h2 className="text-text-main dark:text-white text-2xl font-bold mb-6 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-primary">format_list_bulleted</span>
                                            The Protocol
                                        </h2>
                                        <div className="bg-white dark:bg-[#1a2e1d] rounded-2xl p-6 md:p-8 shadow-sm border border-[#e5ece6] dark:border-[#2a4030]">
                                            <ul className="flex flex-col gap-6">
                                                {practice.steps.map((step, index) => (
                                                    <li key={index} className="flex gap-4 items-start">
                                                        <div className="flex-shrink-0 size-8 rounded-full bg-[#f0f4f1] dark:bg-[#2a3c2d] text-primary font-bold flex items-center justify-center">{index + 1}</div>
                                                        <div>
                                                            <h3 className="font-bold text-lg text-text-main dark:text-white mb-1">{step.title}</h3>
                                                            <p className="text-text-secondary dark:text-gray-400 leading-relaxed">{step.description}</p>
                                                        </div>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </section>
                                    <section>
                                        <h2 className="text-text-main dark:text-white text-2xl font-bold mb-6 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-primary">science</span>
                                            Why it Helps
                                        </h2>
                                        <div className="prose dark:prose-invert max-w-none text-text-secondary dark:text-gray-400 leading-relaxed mb-8">
                                            <p>{practice.whyItHelps}</p>
                                        </div>
                                    </section>
                                </div>
                            </div>
                        </div>
                    </div>
                    <footer className="bg-white dark:bg-[#102213] border-t border-[#e5ece6] dark:border-[#2a4030] py-10 px-10 w-full ml-auto">
                        <div className="max-w-[960px] mx-auto flex flex-col gap-6">
                            <div className="flex items-center gap-2 text-text-main dark:text-white opacity-80">
                                <span className="material-symbols-outlined text-primary">medical_services</span>
                                <h4 className="font-bold text-sm uppercase tracking-widest">Medical Disclaimer</h4>
                            </div>
                            <p className="text-text-secondary dark:text-gray-500 text-sm leading-relaxed">
                                The content provided in HealthGuide, including text, graphics, images, and other material, is for informational purposes only. No material on this site is intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health care provider with any questions you may have regarding a medical condition or treatment. Never disregard professional medical advice or delay in seeking it because of something you have read on this website.
                            </p>
                            <div className="flex justify-between items-center pt-6 border-t border-gray-100 dark:border-[#2a4030]">
                                <p className="text-xs text-gray-400">© 2023 HealthGuide Inc.</p>
                                <div className="flex gap-4">
                                    <a className="text-xs text-gray-500 hover:text-primary transition-colors" href="#">Privacy Policy</a>
                                    <a className="text-xs text-gray-500 hover:text-primary transition-colors" href="#">Terms of Service</a>
                                </div>
                            </div>
                        </div>
                    </footer>
                </main>
            </div>
        </div>
    );
};

export default ProtocolDetail;
