
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { LEARNING_ARTICLES, LEARNING_TOPICS } from '../data/learningContent';
import { PRACTICES } from '../data/knowledgeBase';

const LearningArticle: React.FC = () => {
    const navigate = useNavigate();
    const { articleId } = useParams<{ articleId: string }>();
    const { bookmarkArticle, markArticleAsRead, learningState, resetState } = useApp();
    const [scrolled, setScrolled] = useState(false);

    const article = articleId ? LEARNING_ARTICLES[articleId] : null;
    const topic = article ? LEARNING_TOPICS[article.topicId] : null;

    useEffect(() => {
        if (article && topic) {
            // Mark as read after 2 seconds viewing
            const timer = setTimeout(() => {
                markArticleAsRead(article.articleId, topic.category);
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [article, topic, markArticleAsRead]);

    // Handle Scroll for Outline highlighting (simplified)
    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        if (e.currentTarget.scrollTop > 100) setScrolled(true);
        else setScrolled(false);
    };

    if (!article || !topic) return null;

    const isSaved = learningState.savedArticles.includes(article.articleId);

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white h-screen overflow-hidden flex font-display selection:bg-primary/30">
            {/* Sidebar (Collapsed on mobile) */}
            <nav className="hidden lg:flex w-72 flex-col h-full bg-surface-light dark:bg-surface-dark border-r border-gray-100 dark:border-gray-800/50 flex-shrink-0 z-20 shadow-sm sticky top-0">
                <div className="p-8 pb-4">
                    <div className="flex flex-col gap-4 mb-10 px-2">
                        <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                        <p className="text-gray-400 dark:text-gray-500 text-xs font-medium uppercase tracking-wider">Mission Control</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <button onClick={() => navigate('/learning')} className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-muted-green dark:bg-primary/10 text-gray-900 dark:text-white font-semibold">
                            <span className="material-symbols-outlined text-primary-dark dark:text-primary">menu_book</span>
                            Learning Library
                        </button>
                    </div>
                    <div className="mt-8">
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 px-4">Article Outline</h3>
                        <div className="flex flex-col gap-1 border-l-2 border-gray-200 dark:border-gray-800 ml-4">
                            <a href="#intro" className="pl-4 py-2 text-sm text-gray-500 hover:text-primary border-l-2 border-transparent hover:border-primary -ml-0.5 block transition-colors">00. Introduction</a>
                            {article.contentBlocks.map((block, i) => (
                                <a key={i} href={`#section-${i}`} className="pl-4 py-2 text-sm text-gray-500 hover:text-primary border-l-2 border-transparent hover:border-primary -ml-0.5 block transition-colors">
                                    {`0${i + 1}. ${block.title}`}
                                </a>
                            ))}
                            <a href="#protocols" className="pl-4 py-2 text-sm text-gray-500 hover:text-primary border-l-2 border-transparent hover:border-primary -ml-0.5 block transition-colors">Strategic Protocols</a>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="flex-1 h-full overflow-y-auto relative scroll-smooth bg-white dark:bg-background-dark" onScroll={handleScroll}>
                <div className="max-w-4xl mx-auto px-6 py-12 pb-32">
                    
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-400 mb-8 uppercase tracking-wide">
                        <span className="hover:text-primary cursor-pointer" onClick={() => navigate('/learning')}>Learning</span>
                        <span className="material-symbols-outlined text-sm">chevron_right</span>
                        <span className="hover:text-primary cursor-pointer" onClick={() => navigate(`/learning/topic/${topic.topicId}`)}>{topic.topicName}</span>
                        <span className="material-symbols-outlined text-sm">chevron_right</span>
                        <span className="text-primary">Study Guide</span>
                    </div>

                    <div className="flex justify-between items-start gap-6 mb-8">
                        <div>
                            <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2 block">Interactive Study Guide</span>
                            <h1 className="text-4xl md:text-6xl font-black text-[#111812] dark:text-white tracking-tight leading-[1.1] mb-6">
                                {article.title}
                            </h1>
                            <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl">
                                {article.summary}
                            </p>
                        </div>
                        <button 
                            onClick={() => bookmarkArticle(article.articleId)}
                            className={`p-4 rounded-full border transition-all ${isSaved ? 'bg-primary text-[#111812] border-primary' : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 text-gray-400 hover:text-primary hover:border-primary'}`}
                        >
                            <span className={`material-symbols-outlined text-2xl ${isSaved ? 'filled' : ''}`}>bookmark</span>
                        </button>
                    </div>

                    {/* Video Section */}
                    <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-black shadow-2xl mb-12 group">
                        <iframe 
                            className="absolute inset-0 w-full h-full"
                            src={`${article.videoEmbed}?modestbranding=1&rel=0`} 
                            title="Video Lesson"
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen
                        ></iframe>
                    </div>

                    {/* Core Concepts */}
                    <div className="bg-gray-50 dark:bg-white/5 rounded-3xl p-8 mb-12 border border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="material-symbols-outlined text-primary text-2xl">dataset</span>
                            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500">Core Concepts Summary</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {article.keyConcepts.map((concept, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 shrink-0">
                                        <span className="material-symbols-outlined text-sm font-bold">check</span>
                                    </div>
                                    <span className="font-bold text-[#111812] dark:text-white">{concept}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Content Blocks - Progressive Reveal */}
                    <div className="space-y-6 mb-16 relative">
                        <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-800 hidden md:block" style={{left: '-2rem'}}></div>
                        {article.contentBlocks.map((block, i) => (
                            <details key={i} id={`section-${i}`} className="group relative bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden open:shadow-md transition-all duration-300" open={i === 0}>
                                <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50 dark:hover:bg-white/5 transition-colors select-none">
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 text-xs font-bold text-gray-500 group-open:bg-primary group-open:text-white transition-colors">
                                            0{i + 1}
                                        </div>
                                        <h2 className="text-xl font-bold text-[#111812] dark:text-white group-hover:text-primary transition-colors">{block.title}</h2>
                                    </div>
                                    <span className="material-symbols-outlined text-gray-400 group-open:rotate-180 transition-transform">expand_more</span>
                                </summary>
                                <div className="px-6 pb-8 pt-2 pl-16 md:pl-20 border-t border-gray-100 dark:border-gray-800 animate-in fade-in slide-in-from-top-2 duration-200">
                                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                                        {block.body}
                                    </p>
                                </div>
                            </details>
                        ))}
                    </div>

                    {/* Protocol Integration */}
                    {article.recommendedProtocols.length > 0 && (
                        <div id="protocols" className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 rounded-[2.5rem] p-8 md:p-12 mb-16 border border-green-100 dark:border-green-900/30 text-center">
                            <div className="w-16 h-16 rounded-2xl bg-white dark:bg-surface-dark shadow-md flex items-center justify-center text-primary mx-auto mb-6">
                                <span className="material-symbols-outlined text-4xl">bolt</span>
                            </div>
                            <h2 className="text-3xl font-bold text-[#111812] dark:text-white mb-2">Apply this knowledge</h2>
                            <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-lg mx-auto">
                                Turn this science into action. Add these protocols to your daily plan.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                {article.recommendedProtocols.map(pid => {
                                    const proto = PRACTICES[pid];
                                    if (!proto) return null;
                                    return (
                                        <button 
                                            key={pid}
                                            onClick={() => navigate(`/library/${pid}`)}
                                            className="flex items-center gap-3 bg-white dark:bg-surface-dark px-6 py-4 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border border-gray-100 dark:border-gray-800"
                                        >
                                            <div className="w-10 h-10 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center text-gray-600 dark:text-gray-300">
                                                <span className="material-symbols-outlined">{proto.icon}</span>
                                            </div>
                                            <div className="text-left">
                                                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Protocol</div>
                                                <div className="text-sm font-bold text-[#111812] dark:text-white">{proto.title}</div>
                                            </div>
                                            <span className="material-symbols-outlined text-primary ml-2">add_circle</span>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>
                    )}

                    {/* Next Lesson / Continue Learning */}
                    <div className="border-t border-gray-200 dark:border-gray-800 pt-12">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Continue Learning</h4>
                        <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-gray-100 dark:border-gray-800 flex items-center justify-between group hover:border-primary/30 transition-all cursor-pointer shadow-sm hover:shadow-md">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-400">
                                    <span className="material-symbols-outlined text-2xl">auto_stories</span>
                                </div>
                                <div>
                                    <div className="text-xs text-gray-400 font-bold uppercase mb-1">Next in {topic.topicName}</div>
                                    <div className="text-lg font-bold text-[#111812] dark:text-white group-hover:text-primary transition-colors">Advanced Mechanisms</div>
                                </div>
                            </div>
                            <div className="px-6 py-3 rounded-xl bg-primary text-[#111812] font-bold text-sm shadow-glow group-hover:scale-105 transition-transform">
                                Next Module
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default LearningArticle;
