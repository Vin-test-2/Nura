
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PRACTICES } from '../data/knowledgeBase';

const EXPERTS = [
    { 
        name: 'Dr. Andrew Huberman', 
        title: 'Neuroscientist', 
        focus: ['Sleep', 'Focus', 'Stress'], 
        protocols: ['sunlight_viewing', 'cold_exposure', 'physiological_sigh', 'nsdr'],
        img: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&q=80'
    },
    { 
        name: 'Dr. Peter Attia', 
        title: 'Physician', 
        focus: ['Longevity', 'Metabolism'], 
        protocols: ['zone2_cardio', 'mitochondrial_density'],
        img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80'
    },
    { 
        name: 'Dr. Matthew Walker', 
        title: 'Neuroscientist', 
        focus: ['Sleep'], 
        protocols: ['caffeine_delay'],
        img: 'https://images.unsplash.com/photo-1537368910025-bc005f3410a6?w=400&q=80'
    },
    { 
        name: 'Dr. Satchin Panda', 
        title: 'Biologist', 
        focus: ['Circadian Biology'], 
        protocols: ['tech_sunset'],
        img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80'
    },
    { 
        name: 'Dr. Gabrielle Lyon', 
        title: 'Physician', 
        focus: ['Muscle-Centric Medicine'], 
        protocols: ['protein_breakfast'],
        img: 'https://images.unsplash.com/photo-1594824476969-2335235375c6?w=400&q=80'
    }
];

const ExpertDirectory: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white min-h-screen font-display flex flex-col p-4 md:p-8">
            <header className="flex justify-between items-center mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/dashboard')} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold font-mono">Expert Directory</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Sources of the protocols</p>
                    </div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6">
                {EXPERTS.map((expert, idx) => (
                    <div key={idx} className="bg-white dark:bg-surface-dark p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-14 h-14 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center overflow-hidden border-2 border-gray-100 dark:border-gray-700">
                                <img src={expert.img} alt={expert.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">{expert.name}</h3>
                                <p className="text-xs text-gray-500 uppercase tracking-wider">{expert.title}</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-6">
                            {expert.focus.map((tag, i) => (
                                <span key={i} className="px-2 py-1 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-gray-700 rounded text-[10px] font-bold uppercase text-gray-500">
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Related Protocols</h4>
                            <div className="flex flex-col gap-2">
                                {expert.protocols.map(pid => {
                                    const proto = PRACTICES[pid];
                                    if (!proto) return null;
                                    return (
                                        <button 
                                            key={pid} 
                                            onClick={() => navigate(`/library/${pid}`)}
                                            className="text-left text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary transition-colors flex items-center gap-2 group"
                                        >
                                            <span className="material-symbols-outlined text-gray-400 text-sm group-hover:text-primary">arrow_forward</span>
                                            {proto.title}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                ))}
            </main>
        </div>
    );
};

export default ExpertDirectory;
