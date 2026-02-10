
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PRACTICES } from '../data/knowledgeBase';

const ProtocolLibrary: React.FC = () => {
    const navigate = useNavigate();
    const { resetState } = useApp();
    const [showFilters, setShowFilters] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [selectedDifficulty, setSelectedDifficulty] = useState<string>('Any');
    const [selectedTime, setSelectedTime] = useState<string>('Any');
    const [isLoading, setIsLoading] = useState(true);
    
    const searchInputRef = useRef<HTMLInputElement>(null);

    const categories = ['All', 'Sleep', 'Diet', 'Movement', 'Recovery', 'Mental', 'Environment', 'Longevity'];
    const practicesList = Object.values(PRACTICES);

    useEffect(() => {
        // Simulate "Preparing guidance..." load
        const timer = setTimeout(() => setIsLoading(false), 400);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (showFilters && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [showFilters]);

    const filteredPractices = useMemo(() => {
        const term = searchTerm.toLowerCase().trim();
        return practicesList.filter(p => {
            const matchSearch = term === '' || 
                                p.title.toLowerCase().includes(term) || 
                                p.description.toLowerCase().includes(term);
            
            const matchCategory = selectedCategory === 'All' || p.category === selectedCategory;
            const matchDifficulty = selectedDifficulty === 'Any' || p.difficulty === selectedDifficulty;
            
            let matchTime = true;
            if (selectedTime === '< 10 min') matchTime = p.durationMinutes < 10;
            if (selectedTime === '10-30 min') matchTime = p.durationMinutes >= 10 && p.durationMinutes <= 30;
            if (selectedTime === '> 30 min') matchTime = p.durationMinutes > 30;

            return matchSearch && matchCategory && matchDifficulty && matchTime;
        });
    }, [practicesList, searchTerm, selectedCategory, selectedDifficulty, selectedTime]);

    const handleLogout = () => {
        resetState();
        navigate('/');
    };

    // Generic category-based tags instead of expert names
    const getTagStyles = (practice: any) => {
        const text = practice.category.toLowerCase();
        
        if (text.includes('sleep')) return 'border-blue-100 dark:border-blue-900/30 bg-blue-50 dark:bg-blue-900/10 text-blue-600 dark:text-blue-300';
        if (text.includes('mental')) return 'border-purple-100 dark:border-purple-900/30 bg-purple-50 dark:bg-purple-900/10 text-purple-600 dark:text-purple-300';
        if (text.includes('diet')) return 'border-green-100 dark:border-green-900/30 bg-green-50 dark:bg-green-900/10 text-green-600 dark:text-green-300';
        if (text.includes('movement')) return 'border-red-100 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-300';
        
        return 'border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/5 text-gray-600 dark:text-gray-300';
    };

    const getDifficultyIcon = (difficulty: string) => {
        switch(difficulty) {
            case 'Easy': return 'signal_cellular_alt';
            case 'Medium': return 'signal_cellular_alt_2_bar';
            case 'Hard': return 'signal_cellular_alt';
            default: return 'signal_cellular_alt';
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white h-screen overflow-hidden flex font-display selection:bg-primary/30">
            {/* Mobile Navigation */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 p-4 flex justify-around shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500 active:scale-90 transition-transform" onClick={() => navigate('/dashboard')}>
                    <span className="material-symbols-outlined">wb_sunny</span>
                    <span className="text-xs font-medium">Daily</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-primary active:scale-90 transition-transform">
                    <span className="material-symbols-outlined">style</span>
                    <span className="text-xs font-medium">Cards</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500 active:scale-90 transition-transform" onClick={() => navigate('/check-in')}>
                    <span className="material-symbols-outlined">check_circle</span>
                    <span className="text-xs font-medium">Routine</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500 active:scale-90 transition-transform" onClick={handleLogout}>
                    <span className="material-symbols-outlined">menu</span>
                    <span className="text-xs font-medium">Menu</span>
                </button>
            </div>

            {/* Sidebar - Matching Reference */}
            <nav className="hidden lg:flex w-72 flex-col h-full bg-surface-light dark:bg-surface-dark border-r border-gray-100 dark:border-gray-800/50 flex-shrink-0 z-20 shadow-sm">
                <div className="p-8 pb-4">
                    <div className="flex flex-col gap-4 mb-10 px-2">
                        <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                        <p className="text-gray-400 dark:text-gray-500 text-xs font-medium uppercase tracking-wider">Mission Control</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <button className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left active:scale-95 duration-200" onClick={() => navigate('/dashboard')}>
                            <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-900 dark:text-gray-500 dark:group-hover:text-white">wb_sunny</span>
                            <p className="text-sm font-medium">Daily View</p>
                        </button>
                        <a className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-muted-green dark:bg-primary/10 text-gray-900 dark:text-white group transition-all relative overflow-hidden shadow-sm" href="#">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                            <span className="material-symbols-outlined text-primary-dark dark:text-primary">style</span>
                            <p className="text-sm font-semibold">Protocol Cards</p>
                        </a>
                        <button className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left active:scale-95 duration-200" onClick={() => navigate('/check-in')}>
                            <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-900 dark:text-gray-500 dark:group-hover:text-white">check_circle</span>
                            <p className="text-sm font-medium">Daily Check-In</p>
                        </button>
                        <button className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left active:scale-95 duration-200" onClick={() => navigate('/learning')}>
                            <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-900 dark:text-gray-500 dark:group-hover:text-white">menu_book</span>
                            <p className="text-sm font-medium">Learning</p>
                        </button>
                    </div>
                </div>
                <div className="mt-auto p-6 border-t border-gray-100 dark:border-gray-800/50">
                    <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left active:scale-95 duration-200">
                        <span className="material-symbols-outlined text-gray-400 dark:text-gray-500">settings</span>
                        <p className="text-sm font-medium">Settings & Data</p>
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 h-full overflow-y-auto relative scroll-smooth bg-background-light dark:bg-background-dark animate-page-enter">
                <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 pb-32 lg:pb-12 flex flex-col gap-10">
                    
                    {/* Header */}
                    <header className="flex flex-col gap-4">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                            <div className="space-y-2">
                                <h1 className="text-[#111812] dark:text-white text-3xl sm:text-4xl font-bold tracking-tight">Protocol Cards</h1>
                                <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl leading-relaxed">
                                    A library of science-based tools to optimize your biology.
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <button 
                                    onClick={() => setShowFilters(!showFilters)}
                                    className={`flex items-center gap-2 px-4 py-2 bg-white dark:bg-surface-dark border ${showFilters ? 'border-primary ring-1 ring-primary' : 'border-gray-200 dark:border-gray-700'} rounded-full text-sm font-medium text-gray-600 dark:text-gray-300 hover:border-primary/50 transition-colors btn-premium`}
                                >
                                    <span className="material-symbols-outlined text-[18px]">filter_list</span>
                                    Filter
                                </button>
                                <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-full text-sm font-medium shadow-md shadow-primary/20 hover:bg-primary-dark transition-colors btn-premium">
                                    <span className="material-symbols-outlined text-[18px]">add</span>
                                    New Custom
                                </button>
                            </div>
                        </div>

                        {/* Collapsible Filter Bar */}
                        {showFilters && (
                            <div className="flex flex-wrap gap-4 p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 animate-scale-in shadow-sm origin-top">
                                <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-gray-700 flex-1 min-w-[200px] focus-within:ring-1 focus-within:ring-primary/50 transition-all">
                                    <span className="material-symbols-outlined text-gray-400">search</span>
                                    <input 
                                        ref={searchInputRef}
                                        type="text" 
                                        placeholder="Search by title or description..." 
                                        className="bg-transparent border-none focus:ring-0 text-sm text-[#111812] dark:text-white placeholder-gray-400 p-0 w-full"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                    {searchTerm && (
                                        <button onClick={() => setSearchTerm('')} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                                            <span className="material-symbols-outlined text-[18px]">close</span>
                                        </button>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-gray-700">
                                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Cat:</span>
                                    <select 
                                        className="bg-transparent border-none text-sm font-semibold text-[#111812] dark:text-white focus:ring-0 cursor-pointer p-0"
                                        value={selectedCategory}
                                        onChange={(e) => setSelectedCategory(e.target.value)}
                                    >
                                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-gray-700">
                                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Diff:</span>
                                    <select 
                                        className="bg-transparent border-none text-sm font-semibold text-[#111812] dark:text-white focus:ring-0 cursor-pointer p-0"
                                        value={selectedDifficulty}
                                        onChange={(e) => setSelectedDifficulty(e.target.value)}
                                    >
                                        <option value="Any">Any</option>
                                        <option value="Easy">Easy</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Hard">Hard</option>
                                    </select>
                                </div>
                            </div>
                        )}
                    </header>

                    {/* Grid */}
                    {isLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className="h-64 rounded-3xl skeleton"></div>
                            ))}
                        </div>
                    ) : (
                        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filteredPractices.map((practice, index) => {
                                const tagStyle = getTagStyles(practice);
                                const difficultyIcon = getDifficultyIcon(practice.difficulty);
                                
                                return (
                                    <div 
                                        key={practice.id} 
                                        onClick={() => navigate(`/library/${practice.id}`)}
                                        className="group flex flex-col h-full bg-white dark:bg-surface-dark rounded-3xl border border-gray-100 dark:border-gray-800 card-hover overflow-hidden relative cursor-pointer animate-fade-in-up"
                                        style={{ animationDelay: `${index * 50}ms` }}
                                    >
                                        <div className="w-full h-32 bg-gray-100 dark:bg-black/20 relative overflow-hidden">
                                            <div 
                                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                                style={{backgroundImage: `url("${practice.bgImage}")`}}
                                            ></div>
                                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                                        </div>
                                        
                                        <div className="p-6 flex flex-col flex-1 gap-4 -mt-2 bg-white dark:bg-surface-dark rounded-t-2xl relative z-10">
                                            <div className="flex items-start justify-between">
                                                <div className={`px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider truncate max-w-[140px] ${tagStyle}`}>
                                                    {practice.category}
                                                </div>
                                                <div className="flex gap-4 text-xs font-medium text-gray-400">
                                                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">schedule</span> {practice.durationMinutes}m</span>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">{practice.title}</h3>
                                                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3">
                                                    {practice.description}
                                                </p>
                                            </div>
                                            <div className="mt-auto pt-6 flex items-center justify-between border-t border-gray-50 dark:border-gray-800/50">
                                                <span className="flex items-center gap-1 text-xs font-bold text-gray-400 uppercase tracking-wider"><span className="material-symbols-outlined text-[16px]">{difficultyIcon}</span> {practice.difficulty}</span>
                                                <button className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-50 dark:bg-gray-800 text-gray-400 group-hover:bg-primary group-hover:text-white transition-colors">
                                                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </section>
                    )}

                    {filteredPractices.length === 0 && !isLoading && (
                        <div className="text-center py-20 text-gray-400 animate-fade-in">
                            <span className="material-symbols-outlined text-4xl mb-2">search_off</span>
                            <p>No protocols found for "{searchTerm}".</p>
                            <button onClick={() => setSearchTerm('')} className="mt-4 text-primary font-bold hover:underline">Clear Search</button>
                        </div>
                    )}

                    {/* Footer */}
                    <footer className="mt-auto border-t border-gray-200 dark:border-gray-800 pt-8 animate-fade-in animate-delay-300">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs text-gray-400 dark:text-gray-500">
                            <p className="max-w-3xl leading-relaxed">
                                <strong className="font-bold text-gray-500 dark:text-gray-400 block mb-1">Medical Disclaimer</strong> 
                                This application provides general wellness information and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
                            </p>
                            <div className="flex gap-6 whitespace-nowrap">
                                <a className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors" href="#">Privacy Policy</a>
                                <a className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors" href="#">Terms of Service</a>
                            </div>
                        </div>
                    </footer>
                </div>
            </main>
        </div>
    );
};

export default ProtocolLibrary;
