
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { LEARNING_TOPICS } from '../data/learningContent';

const LearningLibrary: React.FC = () => {
    const navigate = useNavigate();
    const { resetState, learningState } = useApp();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('All Topics');

    const categories = ['All Topics', 'Sleep & Circadian', 'Energy & Metabolism', 'Focus & Mind', 'Longevity'];
    const topicsList = Object.values(LEARNING_TOPICS);

    const filteredTopics = useMemo(() => {
        const term = searchTerm.toLowerCase().trim();
        return topicsList.filter(t => {
            const matchSearch = term === '' || 
                                t.topicName.toLowerCase().includes(term) || 
                                t.description.toLowerCase().includes(term);
            const matchCategory = selectedCategory === 'All Topics' || t.category === selectedCategory;
            return matchSearch && matchCategory;
        });
    }, [topicsList, searchTerm, selectedCategory]);

    const handleLogout = () => {
        resetState();
        navigate('/');
    };

    const getDifficultyColor = (level: string) => {
        switch(level) {
            case 'Beginner': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            case 'Intermediate': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            case 'Advanced': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    // Helper to get article ID to link to directly (assuming 1-to-1 mapping for now based on card visual)
    const getLink = (topic: any) => {
        // If topic has only 1 article, link directly? Or to topic view?
        // Prompt says "Clicking a topic opens topic articles".
        // Let's go to topic view.
        return `/learning/topic/${topic.topicId}`;
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white h-screen overflow-hidden flex font-display selection:bg-primary/30">
            {/* Mobile Navigation */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 p-4 flex justify-around shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500" onClick={() => navigate('/dashboard')}>
                    <span className="material-symbols-outlined">wb_sunny</span>
                    <span className="text-xs font-medium">Daily</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-primary">
                    <span className="material-symbols-outlined">menu_book</span>
                    <span className="text-xs font-medium">Learn</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500" onClick={() => navigate('/check-in')}>
                    <span className="material-symbols-outlined">check_circle</span>
                    <span className="text-xs font-medium">Routine</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500" onClick={handleLogout}>
                    <span className="material-symbols-outlined">logout</span>
                    <span className="text-xs font-medium">Exit</span>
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
                        <a className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-muted-green dark:bg-primary/10 text-gray-900 dark:text-white group transition-all relative overflow-hidden" href="#">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                            <span className="material-symbols-outlined text-primary-dark dark:text-primary">menu_book</span>
                            <p className="text-sm font-semibold">Learning</p>
                        </a>
                    </div>
                </div>
                <div className="mt-auto p-6 border-t border-gray-100 dark:border-gray-800/50">
                    <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left">
                        <span className="material-symbols-outlined text-gray-400 dark:text-gray-500">settings</span>
                        <p className="text-sm font-medium">Settings & Data</p>
                    </button>
                </div>
            </nav>

            <main className="flex-1 h-full overflow-y-auto relative scroll-smooth bg-background-light dark:bg-background-dark">
                <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 pb-32 lg:pb-12 flex flex-col gap-10">
                    
                    {/* Header */}
                    <header className="flex flex-col gap-6">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                            <div>
                                <span className="inline-block px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold uppercase tracking-widest rounded-full mb-2">Science & Principles</span>
                                <h1 className="text-[#111812] dark:text-white text-3xl sm:text-4xl font-black tracking-tight">Learning Library</h1>
                                <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-2xl text-lg">
                                    Understand the mechanics behind your health. Simple summaries of complex biological concepts.
                                </p>
                            </div>
                            <div className="relative group w-full sm:w-auto">
                                <input 
                                    className="pl-10 pr-4 py-3 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-800 rounded-2xl text-sm w-full sm:w-72 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-gray-400 text-[#111812] dark:text-white shadow-sm" 
                                    placeholder="Search topics..." 
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                <span className="material-symbols-outlined absolute left-3 top-3 text-gray-400 text-[20px]">search</span>
                            </div>
                        </div>

                        {/* Filter Tabs */}
                        <div className="flex flex-wrap gap-2 pt-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all border ${
                                        selectedCategory === cat 
                                        ? 'bg-[#111812] text-white border-[#111812] dark:bg-white dark:text-[#111812] dark:border-white shadow-lg' 
                                        : 'bg-white dark:bg-surface-dark text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </header>

                    {/* Topic Grid */}
                    <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {filteredTopics.map((topic) => {
                            const isSaved = topic.articleIds.some(id => learningState.savedArticles.includes(id));
                            const isRead = topic.articleIds.every(id => learningState.readArticles.includes(id));

                            return (
                                <div 
                                    key={topic.topicId} 
                                    onClick={() => navigate(getLink(topic))}
                                    className="group flex flex-col bg-white dark:bg-surface-dark rounded-[2rem] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-white dark:border-gray-800 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden cursor-pointer h-full"
                                >
                                    {/* Thumbnail Area */}
                                    <div className="relative w-full aspect-[16/10] bg-gray-100 dark:bg-gray-800 rounded-2xl mb-6 overflow-hidden">
                                        <div className="absolute inset-0 bg-center bg-cover transform group-hover:scale-105 transition-transform duration-700" style={{backgroundImage: `url('${topic.thumbnail}')`}}></div>
                                        <div className="absolute top-4 right-4 flex gap-2">
                                            {isSaved && (
                                                <div className="bg-white/90 backdrop-blur rounded-full p-2 text-primary shadow-sm">
                                                    <span className="material-symbols-outlined text-lg filled">bookmark</span>
                                                </div>
                                            )}
                                            {isRead && (
                                                <div className="bg-green-100/90 backdrop-blur rounded-full px-3 py-1 flex items-center gap-1 shadow-sm text-green-800 text-xs font-bold">
                                                    <span className="material-symbols-outlined text-sm filled">check_circle</span> Read
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex flex-col flex-grow">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className={`px-2 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider ${getDifficultyColor(topic.difficultyLevel)}`}>
                                                {topic.category.split(' ')[0]}
                                            </span>
                                            {isSaved && <span className="material-symbols-outlined text-primary text-lg filled">bookmark</span>}
                                        </div>
                                        
                                        <h3 className="text-2xl font-bold text-[#111812] dark:text-white mb-2 leading-tight group-hover:text-primary transition-colors">
                                            {topic.topicName}
                                        </h3>
                                        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed line-clamp-3 mb-6">
                                            {topic.description}
                                        </p>

                                        {/* Footer */}
                                        <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wide">
                                                <span className="material-symbols-outlined text-sm">verified</span>
                                                Science Backed
                                            </div>
                                            <div className="w-10 h-10 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center text-gray-400 group-hover:bg-primary group-hover:text-[#111812] transition-colors">
                                                <span className="material-symbols-outlined">arrow_forward</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </section>

                    {filteredTopics.length === 0 && (
                        <div className="text-center py-20 text-gray-400">
                            <span className="material-symbols-outlined text-4xl mb-2 opacity-50">search_off</span>
                            <p>No topics found matching "{searchTerm}".</p>
                            <button onClick={() => {setSearchTerm(''); setSelectedCategory('All Topics');}} className="mt-4 text-primary font-bold hover:underline">Clear Filters</button>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default LearningLibrary;
