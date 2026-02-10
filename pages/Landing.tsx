
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Landing: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-hero-gradient dark:bg-hero-gradient-dark font-display opacity-0 animate-fade-in">
            {/* Header */}
            <header className="w-full glass-panel sticky top-0 z-50 transition-all duration-300">
                <div className="mx-auto max-w-[1280px] px-4 py-4 lg:px-10 flex items-center justify-between whitespace-nowrap">
                    <div className="flex items-center gap-3 text-text-main dark:text-white group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-8 w-auto" />
                    </div>
                    <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
                        <div className="flex items-center gap-8">
                            <Link to="/login" className="text-text-main/80 dark:text-white/80 hover:text-text-main dark:hover:text-white transition-colors text-sm font-medium leading-normal">Login</Link>
                        </div>
                        <button 
                            onClick={() => navigate('/start')}
                            className="btn-premium flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-primary text-[#111812] shadow-glow text-sm font-bold leading-normal tracking-wide"
                        >
                            <span className="truncate">Get Started</span>
                        </button>
                    </div>
                    <div className="md:hidden flex items-center">
                        <span className="material-symbols-outlined text-text-main dark:text-white cursor-pointer hover:text-primary transition-colors active:scale-90 duration-200">menu</span>
                    </div>
                </div>
            </header>

            <main className="layout-container flex h-full grow flex-col">
                {/* Hero Section */}
                <div className="relative px-4 py-24 md:px-10 lg:px-40 flex flex-1 justify-center overflow-hidden">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none translate-x-1/3 -translate-y-1/4 animate-pulse duration-[5000ms]"></div>
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[80px] -z-10 pointer-events-none -translate-x-1/3 translate-y-1/4 animate-pulse duration-[7000ms]"></div>
                    <div className="layout-content-container flex flex-col max-w-[1200px] flex-1 z-10">
                        <div className="@container">
                            <div className="flex flex-col gap-16 py-4 md:py-10 @[864px]:flex-row-reverse items-center">
                                <div className="relative w-full @[864px]:w-1/2 group perspective-1000 opacity-0 animate-fade-in-up animate-delay-200">
                                    <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full transform scale-90 translate-y-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                    <div 
                                        className="relative w-full bg-center bg-no-repeat aspect-[4/3] bg-cover rounded-2xl shadow-2xl transition-transform duration-500 hover:scale-[1.01] border border-white/20 dark:border-white/10" 
                                        style={{backgroundImage: 'url("https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80")', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'}}
                                    >
                                        <div className="absolute -bottom-6 -left-6 glass-panel p-4 rounded-xl flex items-center gap-3 animate-bounce-slow shadow-lg max-w-[240px]">
                                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                                <span className="material-symbols-outlined text-xl">check_circle</span>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-text-main dark:text-white">Daily Goal Met</p>
                                                <p className="text-[10px] text-text-main/60 dark:text-white/60">Morning sunlight exposure</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-8 @[864px]:w-1/2 @[864px]:pr-12 justify-center opacity-0 animate-fade-in-up">
                                    <div className="flex flex-col gap-6 text-left">
                                        <div className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-dark dark:text-primary text-xs font-bold uppercase tracking-wider mb-2">
                                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                                            Evidence-aligned wellness
                                        </div>
                                        <h1 className="text-text-main dark:text-white text-5xl font-black leading-[1.1] tracking-tight @[480px]:text-6xl lg:text-7xl text-balance drop-shadow-sm">
                                            Health guidance you can actually stick to.
                                        </h1>
                                        <h2 className="text-text-main/70 dark:text-white/70 text-lg md:text-xl font-light leading-relaxed text-balance max-w-lg">
                                            Simple habits supported by behavioral science — explained clearly, personalized gently for your longevity.
                                        </h2>
                                    </div>
                                    <div className="flex flex-wrap gap-4 mt-2">
                                        <button 
                                            onClick={() => navigate('/start')}
                                            className="btn-premium group relative flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-8 bg-primary text-[#111812] shadow-glow"
                                        >
                                            <span className="relative z-10 text-lg font-bold leading-normal tracking-wide mr-2">Get Started</span>
                                            <span className="material-symbols-outlined relative z-10 transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
                                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                        </button>
                                        <button className="btn-premium group flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-8 bg-transparent border-2 border-[#dbe6dd] dark:border-white/20 text-text-main dark:text-white hover:bg-white hover:border-white dark:hover:bg-white/10 dark:hover:border-white/30">
                                            <span className="text-lg font-bold leading-normal tracking-wide mr-2">How It Works</span>
                                            <span className="material-symbols-outlined text-lg opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300">play_circle</span>
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-4 mt-4 pt-6 border-t border-black/5 dark:border-white/5">
                                        <div className="flex -space-x-3">
                                            <div className="w-8 h-8 rounded-full border-2 border-white dark:border-[#0c180e] bg-gray-200 bg-cover" style={{backgroundImage: "url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80')"}}></div>
                                            <div className="w-8 h-8 rounded-full border-2 border-white dark:border-[#0c180e] bg-gray-300 bg-cover" style={{backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80')"}}></div>
                                            <div className="w-8 h-8 rounded-full border-2 border-white dark:border-[#0c180e] bg-gray-400 bg-cover" style={{backgroundImage: "url('https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80')"}}></div>
                                        </div>
                                        <p className="text-sm font-medium text-text-main/60 dark:text-white/60">Trusted by 10,000+ health optimizers</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* How It Works */}
                <div className="relative w-full py-24 overflow-hidden">
                    <div className="absolute inset-0 bg-white/50 dark:bg-black/20 backdrop-blur-sm -z-10"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-20"></div>
                    <div className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center">
                        <div className="layout-content-container flex flex-col max-w-[1200px] flex-1">
                            <div className="flex flex-col gap-16">
                                <div className="flex flex-col gap-6 text-center items-center">
                                    <h1 className="text-text-main dark:text-white text-4xl md:text-5xl font-black leading-tight tracking-tight">
                                        How It Works
                                    </h1>
                                    <p className="max-w-[600px] text-lg text-text-main/60 dark:text-white/60 font-light leading-relaxed">
                                        We turn complex health protocols into a simple daily checklist tailored to your life.
                                    </p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent z-0"></div>
                                    {[
                                        { icon: "flag", title: "Tell us your goal", desc: "Whether it's better sleep, longevity, or focus, choose what matters most to you." },
                                        { icon: "quiz", title: "Answer simple questions", desc: "We'll ask about your current routine to fit new habits seamlessly into your day." },
                                        { icon: "calendar_month", title: "Get clear daily guidance", desc: "Receive a personalized, science-backed schedule that's easy to follow." }
                                    ].map((step, i) => (
                                        <div key={i} className={`relative z-10 flex flex-1 gap-6 rounded-3xl border border-white/40 dark:border-white/5 bg-white/60 dark:bg-white/5 p-8 flex-col items-center text-center group hover:-translate-y-2 hover:bg-white dark:hover:bg-white/10 transition-all duration-500 shadow-sm hover:shadow-xl backdrop-blur-md opacity-0 animate-fade-in-up`} style={{animationDelay: `${100 * i}ms`}}>
                                            <div className="relative">
                                                <div className="absolute inset-0 bg-primary/40 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                                <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-white to-gray-50 dark:from-white/10 dark:to-white/5 text-primary shadow-inner mb-2 group-hover:scale-110 transition-transform duration-500 border border-white/20">
                                                    <span className="material-symbols-outlined text-[32px]">{step.icon}</span>
                                                </div>
                                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-text-main dark:bg-white text-white dark:text-black rounded-full text-xs font-bold flex items-center justify-center">{i + 1}</div>
                                            </div>
                                            <div className="space-y-3">
                                                <h2 className="text-text-main dark:text-white text-xl font-bold leading-tight">{step.title}</h2>
                                                <p className="text-text-main/60 dark:text-white/60 text-sm leading-relaxed">{step.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Core Philosophy */}
                <div className="px-4 py-24 md:px-10 lg:px-40 flex flex-1 justify-center bg-white dark:bg-white/5 border-y border-gray-100 dark:border-white/5">
                    <div className="layout-content-container flex flex-col max-w-[1200px] flex-1 gap-16">
                        <div className="text-center max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold text-text-main dark:text-white tracking-tight mb-4">Our Core Philosophy</h2>
                            <p className="text-text-main/60 dark:text-white/60 leading-relaxed">Built for the long term, not for the hype cycle. We prioritize what actually works.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                             {[
                                { icon: "trending_up", title: "Consistency Over Perfection", desc: "We don't expect you to be a robot. Our system adapts when you miss a day, focusing on getting back on track rather than breaking streaks." },
                                { icon: "account_tree", title: "Rule-Based Logic (No AI)", desc: "Your health shouldn't be guessed by a chatbot. We use deterministic algorithms so you always know exactly why a recommendation was made." },
                                { icon: "spa", title: "Calm, Focused Interface", desc: "No doomscrolling, no ads, no engagement traps. Just a serene, quiet space dedicated entirely to your wellbeing and focus." }
                             ].map((item, i) => (
                                <div key={i} className="flex flex-col items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
                                    <div className="w-12 h-12 rounded-xl bg-gray-50 dark:bg-white/10 flex items-center justify-center text-primary mb-2">
                                        <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-text-main dark:text-white">{item.title}</h3>
                                    <p className="text-text-main/60 dark:text-white/60 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                             ))}
                        </div>
                    </div>
                </div>

                {/* Protocol Library */}
                <div className="px-4 py-24 md:px-10 lg:px-40 flex flex-1 justify-center bg-background-light dark:bg-background-dark">
                    <div className="layout-content-container flex flex-col max-w-[1200px] flex-1 gap-12">
                        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-black/5 dark:border-white/5 pb-8">
                            <div className="max-w-xl">
                                <h2 className="text-3xl md:text-4xl font-bold text-text-main dark:text-white tracking-tight mb-4">Protocol Library</h2>
                                <p className="text-text-main/60 dark:text-white/60 text-lg">Browse hundreds of verified protocols derived from trusted sources.</p>
                            </div>
                            <a className="text-primary font-bold hover:text-primary-dark transition-colors flex items-center gap-1 group" href="#">
                                View all categories <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </a>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { icon: "bedtime", title: "Sleep Optimization", desc: "Circadian alignment, temperature regulation, and wind-down routines." },
                                { icon: "bolt", title: "Energy & Focus", desc: "Morning protocols, caffeine timing, and deep work blocks." },
                                { icon: "hourglass_top", title: "Longevity", desc: "Zone 2 cardio, strength metrics, and nutritional frameworks." },
                                { icon: "self_improvement", title: "Stress Management", desc: "Physiological sigh, NSDR, and heat/cold exposure protocols." }
                            ].map((proto, i) => (
                                <div key={i} className="glass-panel p-6 rounded-2xl flex flex-col gap-4 group cursor-pointer hover:border-primary/30 transition-all duration-300 hover:bg-white dark:hover:bg-white/10 hover:-translate-y-1 hover:shadow-lg">
                                    <div className="flex justify-between items-start">
                                        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg text-primary transition-colors group-hover:bg-primary/20">
                                            <span className="material-symbols-outlined">{proto.icon}</span>
                                        </div>
                                        <span className="material-symbols-outlined text-gray-300 group-hover:text-primary transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5">arrow_outward</span>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-text-main dark:text-white mb-1 group-hover:text-primary transition-colors">{proto.title}</h3>
                                        <p className="text-xs text-text-main/50 dark:text-white/50">{proto.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Transparency / Engineering */}
                <div className="relative px-4 py-24 md:px-10 lg:px-40 flex flex-1 justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-primary/5 -skew-y-2 transform origin-top-left scale-110 z-0"></div>
                    <div className="layout-content-container flex flex-col max-w-[1000px] flex-1 relative z-10">
                        <div className="glass-panel rounded-3xl p-8 md:p-16 border border-primary/10 shadow-xl flex flex-col md:flex-row gap-12 items-center hover:border-primary/30 transition-colors duration-500">
                            <div className="flex-1 space-y-6">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary-dark dark:text-primary text-xs font-bold uppercase tracking-wider">
                                    <span className="material-symbols-outlined text-sm">verified_user</span> Transparency First
                                </div>
                                <h2 className="text-3xl font-bold text-text-main dark:text-white">Engineered for Reliability, Not Hallucinations</h2>
                                <p className="text-text-main/70 dark:text-white/70 leading-relaxed">
                                    Unlike AI chat bots that can invent facts, Nura uses a <span className="font-bold text-text-main dark:text-white">deterministic, rule-based engine</span>. Every recommendation is directly linked to a specific source. You can inspect the logic, edit the parameters, and trust that the system operates with 100% predictability.
                                </p>
                                <button className="text-sm font-bold border-b-2 border-primary pb-1 hover:text-primary transition-colors">Read our engineering manifesto</button>
                            </div>
                            <div className="w-full md:w-1/3 flex justify-center">
                                <div className="relative w-48 h-48 bg-white dark:bg-black/40 rounded-full flex items-center justify-center border border-dashed border-primary/30">
                                    <div className="absolute inset-0 border-4 border-primary/10 rounded-full animate-spin-slow" style={{animationDuration: '10s'}}></div>
                                    <div className="text-center">
                                        <span className="material-symbols-outlined text-4xl text-primary mb-2">code_blocks</span>
                                        <p className="text-xs font-mono text-text-main/50 dark:text-white/50">Pure Logic</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQ */}
                <div className="px-4 py-24 md:px-10 lg:px-40 flex flex-1 justify-center bg-white dark:bg-background-dark">
                    <div className="layout-content-container flex flex-col max-w-[800px] flex-1">
                        <h2 className="text-3xl font-bold text-text-main dark:text-white mb-12 text-center">Frequently Asked Questions</h2>
                        <div className="flex flex-col gap-4">
                            {[
                                { q: "Is this medical advice?", a: "No. Nura is an informational tool designed to help you organize and apply general wellness practices found in public research. Always consult your physician before starting any new protocol." },
                                { q: "Where do the protocols come from?", a: "We curate protocols from public content from widely respected fields like neuroscience, biology, and nutrition." },
                                { q: "Is my data private?", a: "Absolutely. Your health data is stored locally on your device whenever possible, and encrypted in transit. We do not sell your data to advertisers." }
                            ].map((faq, i) => (
                                <details key={i} className="group border-b border-black/5 dark:border-white/5 pb-4">
                                    <summary className="flex cursor-pointer items-center justify-between py-4 text-lg font-bold text-text-main dark:text-white hover:text-primary transition-colors select-none">
                                        {faq.q}
                                        <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180">expand_more</span>
                                    </summary>
                                    <div className="py-2 text-text-main/70 dark:text-white/70 leading-relaxed opacity-0 group-open:animate-fade-in">
                                        {faq.a}
                                    </div>
                                </details>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="w-full bg-white dark:bg-black/80 border-t border-[#dbe6dd] dark:border-white/10 py-20 backdrop-blur-sm relative z-20">
                <div className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center">
                    <div className="layout-content-container flex flex-col max-w-[960px] flex-1 gap-12">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                            <div className="flex items-center gap-3 text-text-main dark:text-white">
                                <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzEzRUMzNyIvPgo8cGF0aCBkPSJNMTAgMjRWOEwyMiAyNFY4IiBzdHJva2U9IiMwQzE4MEUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="Nura" className="h-6 w-auto" />
                            </div>
                            <div className="flex gap-8">
                                <a className="text-sm font-medium text-text-main/60 dark:text-white/60 hover:text-primary transition-colors" href="#">Privacy</a>
                                <a className="text-sm font-medium text-text-main/60 dark:text-white/60 hover:text-primary transition-colors" href="#">Terms</a>
                                <a className="text-sm font-medium text-text-main/60 dark:text-white/60 hover:text-primary transition-colors" href="#">Support</a>
                            </div>
                        </div>
                        <div className="rounded-2xl bg-gray-100 dark:bg-white/5 p-8 md:p-10 text-center border-l-4 border-primary shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex flex-col items-center gap-3 mb-4">
                                <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-3xl">medical_information</span>
                                <h4 className="font-bold text-text-main/80 dark:text-white/80 uppercase tracking-wider text-xs">Medical Disclaimer</h4>
                            </div>
                            <p className="text-sm text-text-main/60 dark:text-white/50 leading-relaxed max-w-[800px] mx-auto text-balance">
                                This app provides guidance for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this website.
                            </p>
                        </div>
                        <div className="text-center text-xs text-text-main/30 dark:text-white/30 font-medium">
                            © 2023 Nura Inc. All rights reserved.
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
