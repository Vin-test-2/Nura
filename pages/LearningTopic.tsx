
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { LEARNING_TOPICS, LEARNING_ARTICLES } from '../data/learningContent';

const LearningTopic: React.FC = () => {
    const navigate = useNavigate();
    const { topicId } = useParams<{ topicId: string }>();
    const { resetState, learningState } = useApp();

    const topic = topicId ? LEARNING_TOPICS[topicId] : null;

    if (!topic) {
        return (
            <div className="flex items-center justify-center h-screen bg-background-light dark:bg-background-dark text-text-main dark:text-white">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Topic Not Found</h2>
                    <button onClick={() => navigate('/learning')} className="text-primary hover:underline">Back to Library</button>
                </div>
            </div>
        );
    }

    const articles = topic.articleIds.map(id => LEARNING_ARTICLES[id]).filter(Boolean);

    const handleLogout = () => {
        resetState();
        navigate('/');
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white h-screen overflow-hidden flex font-display selection:bg-primary/30">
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
                <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 pb-32 lg:pb-12 flex flex-col gap-10">
                    <header className="flex flex-col gap-4">
                        <button onClick={() => navigate('/learning')} className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-primary transition-colors w-fit">
                            <span className="material-symbols-outlined text-lg">arrow_back</span>
                            Back to Library
                        </button>
                        <div className="flex flex-col gap-2">
                            <span className="text-primary text-xs font-bold uppercase tracking-widest">{topic.category}</span>
                            <h1 className="text-4xl md:text-5xl font-black text-[#111812] dark:text-white tracking-tight">{topic.topicName}</h1>
                            <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl leading-relaxed">{topic.description}</p>
                        </div>
                    </header>

                    <section className="flex flex-col gap-6">
                        <h2 className="text-xl font-bold border-b border-gray-200 dark:border-gray-800 pb-4">Modules in this Topic</h2>
                        {articles.map((article, idx) => {
                            const isRead = learningState.readArticles.includes(article.articleId);
                            const isSaved = learningState.savedArticles.includes(article.articleId);
                            const thumb = article.thumbnail || topic.thumbnail;

                            return (
                                <div 
                                    key={article.articleId}
                                    onClick={() => navigate(`/learning/article/${article.articleId}`)}
                                    className="group flex flex-col md:flex-row gap-6 p-6 bg-white dark:bg-surface-dark rounded-3xl border border-gray-100 dark:border-gray-800 hover:border-primary/30 transition-all cursor-pointer shadow-sm hover:shadow-lg items-center"
                                >
                                    <div className="w-full md:w-48 h-32 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center text-primary-dark/30 dark:text-white/20 shrink-0 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-cover bg-center opacity-90 group-hover:scale-105 transition-transform duration-500" style={{backgroundImage: `url('${thumb}')`}}></div>
                                        <div className="absolute inset-0 bg-black/10"></div>
                                        <span className="material-symbols-outlined text-4xl relative z-10 text-white drop-shadow-md opacity-80 group-hover:opacity-100 transition-opacity">play_circle</span>
                                    </div>
                                    <div className="flex-1 flex flex-col gap-2">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Module {idx + 1}</span>
                                            {isRead && <span className="text-green-500 material-symbols-outlined text-sm">check_circle</span>}
                                            {isSaved && <span className="text-primary material-symbols-outlined text-sm">bookmark</span>}
                                        </div>
                                        <h3 className="text-xl font-bold text-[#111812] dark:text-white group-hover:text-primary transition-colors">{article.title}</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">{article.summary}</p>
                                        <div className="flex items-center gap-4 mt-2 text-xs font-medium text-gray-400">
                                            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> {article.estimatedReadTime} min</span>
                                            {article.expertSource && (
                                                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">person</span> {article.expertSource}</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-400 group-hover:bg-primary group-hover:text-[#111812] group-hover:border-primary transition-all">
                                        <span className="material-symbols-outlined">arrow_forward</span>
                                    </div>
                                </div>
                            );
                        })}
                    </section>
                </div>
            </main>
        </div>
    );
};

export default LearningTopic;
