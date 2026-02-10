
import React, { useMemo, useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { UnifiedDecisionEngine } from '../services/UnifiedDecisionEngine';
import { GuidanceInput, GuidanceItem, GuidanceStack } from '../types';
import { InterventionTimingEngine } from '../services/InterventionTimingEngine';
import { PRACTICES } from '../data/knowledgeBase';

// Reflection Modal Component
const ReflectionModal: React.FC<{ 
    isOpen: boolean; 
    onClose: () => void; 
    onSubmit: (reflection: 'calm' | 'neutral' | 'helpful' | 'difficult', note: string) => void; 
}> = ({ isOpen, onClose, onSubmit }) => {
    const [note, setNote] = useState('');
    const [reflection, setReflection] = useState<'calm' | 'neutral' | 'helpful' | 'difficult' | null>(null);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm animate-fade-in">
            <div className="bg-white dark:bg-surface-dark rounded-3xl p-6 md:p-8 w-full max-w-md shadow-2xl border border-white/20 animate-scale-in">
                <h3 className="text-xl font-bold text-[#111812] dark:text-white mb-2">How did that feel?</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Brief reflection reinforces the habit loop.</p>
                
                <div className="grid grid-cols-2 gap-3 mb-6">
                    {['Calm', 'Helpful', 'Neutral', 'Difficult'].map((opt) => {
                        const val = opt.toLowerCase() as any;
                        return (
                            <button
                                key={opt}
                                onClick={() => setReflection(val)}
                                className={`p-3 rounded-xl border font-medium text-sm transition-all duration-200 active:scale-95 ${reflection === val 
                                    ? 'bg-primary/10 border-primary text-primary-dark dark:text-primary' 
                                    : 'border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5'}`}
                            >
                                {opt}
                            </button>
                        );
                    })}
                </div>

                <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional note..."
                    className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-black/20 p-4 text-sm text-[#111812] dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 mb-6 resize-none h-24 transition-all"
                />

                <div className="flex gap-3">
                    <button 
                        onClick={onClose}
                        className="flex-1 py-3 rounded-xl font-bold text-sm text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors active:scale-95 duration-200"
                    >
                        Skip
                    </button>
                    <button 
                        onClick={() => onSubmit(reflection || 'neutral', note)}
                        className="flex-1 py-3 rounded-xl bg-primary hover:bg-primary-dark text-[#111812] font-bold text-sm shadow-lg shadow-primary/20 transition-all active:scale-95 duration-200"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

// Timeline Component
const TimelineScrubber = () => {
    const phases = ['Morning', 'Midday', 'Afternoon', 'Evening'];
    const phaseRaw = InterventionTimingEngine.getCircadianPhase();
    
    let displayPhaseIndex = 0;
    if (phaseRaw === 'morning') displayPhaseIndex = 0;
    else if (phaseRaw === 'midday') displayPhaseIndex = 1;
    else if (phaseRaw === 'dip') displayPhaseIndex = 2; 
    else displayPhaseIndex = 3;

    return (
        <div className="w-full bg-white dark:bg-surface-dark rounded-2xl p-5 border border-gray-100 dark:border-gray-800 shadow-sm animate-fade-in-up">
            <div className="flex justify-between items-center text-[10px] font-bold uppercase text-gray-400 mb-3 px-1 tracking-wider">
                {phases.map((p, i) => (
                    <span key={p} className={`transition-colors duration-300 ${i === displayPhaseIndex ? 'text-primary' : ''}`}>{p}</span>
                ))}
            </div>
            <div className="relative h-2 bg-gray-100 dark:bg-gray-700 rounded-full w-full overflow-hidden">
                <div 
                    className="absolute h-full bg-primary rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(19,236,55,0.4)]" 
                    style={{
                        left: `${(displayPhaseIndex / 4) * 100}%`, 
                        width: '25%'
                    }}
                ></div>
            </div>
        </div>
    );
};

const Dashboard: React.FC = () => {
  const { userName, resetState, onboarding, history, logPractice, logDailyMetric, activeProtocols, protocolStats, recordImpressions, evolution, userStateGraph, momentum, prediction, cognitiveLoad, drift, lifeRhythm, safety, lifeModel, trajectoryOptimization, recordSafetyLog, logSystemEvent, toggleProtocol, isProtocolActive, geminiNarrative } = useApp();
  const navigate = useNavigate();
  const [activeReflectionItem, setActiveReflectionItem] = useState<GuidanceItem | null>(null);
  const [hydrationDone, setHydrationDone] = useState(false);
  
  const todayStr = new Date().toISOString().split('T')[0];

  // Determine Time Context for UI Greeting (Clock Time)
  const getGreeting = () => {
      const hour = new Date().getHours();
      if (hour < 5) return 'Night';
      if (hour < 12) return 'Morning';
      if (hour < 17) return 'Afternoon';
      return 'Evening';
  };
  const greeting = getGreeting();

  // Engine Time Phase (Biological Time)
  const enginePhase = InterventionTimingEngine.getCircadianPhase();

  // Check hydration status on load
  useEffect(() => {
      const hasHydrated = history.practiceLog.some(l => l.practiceId === 'hydration_check' && l.date.startsWith(todayStr));
      setHydrationDone(hasHydrated);
  }, [history.practiceLog, todayStr]);

  // Self-Healing: Ensure active protocols exist if goal is selected
  useEffect(() => {
      if (activeProtocols.length === 0 && onboarding.selectedGoal) {
          const defaults = Object.values(PRACTICES)
              .filter(p => p.defaultAssignedGoals.includes(onboarding.selectedGoal!))
              .map(p => p.id);
          
          defaults.forEach(id => {
              if (!isProtocolActive(id)) toggleProtocol(id);
          });
      }
  }, [activeProtocols.length, onboarding.selectedGoal, isProtocolActive, toggleProtocol]);

  // 1. Empty State Safety
  if (!onboarding.selectedGoal) {
      return (
          <div className="min-h-screen bg-background-light dark:bg-background-dark flex flex-col items-center justify-center p-8 text-center font-display animate-page-enter">
              <div className="w-20 h-20 bg-gray-100 dark:bg-white/5 rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-gray-400 text-4xl">dashboard_customize</span>
              </div>
              <h1 className="text-2xl font-bold text-text-main dark:text-white mb-2">Setup Required</h1>
              <p className="text-text-main/60 dark:text-white/60 mb-8 max-w-md">
                  We need to know your goals to build your dashboard. Please complete the onboarding process.
              </p>
              <button 
                  onClick={() => navigate('/onboarding/step1')}
                  className="btn-premium bg-primary hover:bg-primary-dark text-[#111812] font-bold py-3 px-8 rounded-xl transition-colors shadow-glow"
              >
                  Start Onboarding
              </button>
          </div>
      );
  }

  // 3. Run Unified Guidance Engine
  const { stack: guidanceStack, logs: safetyLogs } = useMemo(() => {
      const todaysMetric = evolution.metricsLog.find(m => m.date === todayStr);

      const input: GuidanceInput = {
          goal: onboarding.selectedGoal,
          profile: onboarding.diagnosticProfile,
          userName: userName,
          timeOfDay: enginePhase === 'midday' || enginePhase === 'dip' ? 'afternoon' : enginePhase, // Map engine phases to UI types
          history: history,
          activeProtocols: activeProtocols,
          protocolStats: protocolStats,
          evolutionState: evolution.currentState,
          todaysMetrics: todaysMetric,
          userStateGraph: userStateGraph,
          momentumState: momentum,
          predictionState: prediction,
          cognitiveLoadState: cognitiveLoad,
          driftState: drift,
          lifeRhythmState: lifeRhythm,
          safetyState: safety,
          lifeModelState: lifeModel,
          trajectoryState: trajectoryOptimization
      };
      
      // Execute the deterministic pipeline
      return UnifiedDecisionEngine.execute(input);
      
  }, [onboarding.selectedGoal, onboarding.diagnosticProfile, enginePhase, history, activeProtocols, protocolStats, evolution.currentState, evolution.metricsLog, todayStr, userStateGraph, momentum, prediction, cognitiveLoad, drift, lifeRhythm, safety.interventionTimestamps.length, lifeModel, trajectoryOptimization]);

  // Record logs with DEFERRAL to avoid blocking initial render
  useEffect(() => {
      const timer = setTimeout(() => {
          if (safetyLogs && safetyLogs.length > 0) {
              safetyLogs.forEach(log => {
                  const existing = safety.safetyLogs.find(l => l.timestamp === log.timestamp);
                  if (!existing) recordSafetyLog(log);
              });
          }
      }, 1000);
      return () => clearTimeout(timer);
  }, [safetyLogs]);

  // Record impressions with DEFERRAL
  useEffect(() => {
      const timer = setTimeout(() => {
          const idsToRecord = [];
          if (guidanceStack.primary) idsToRecord.push(guidanceStack.primary.practice.id);
          guidanceStack.secondary.forEach(i => idsToRecord.push(i.practice.id));
          if (idsToRecord.length > 0) recordImpressions(idsToRecord);
      }, 1200); // Slight offset from safety logs to spread updates
      return () => clearTimeout(timer);
  }, [guidanceStack]);

  const { primary: heroItem, secondary: secondaryItems, narrative, stabilityMode } = guidanceStack;
  
  const allVisibleItems = [heroItem, ...secondaryItems].filter(i => i !== null) as GuidanceItem[];
  const completedCount = allVisibleItems.filter(i => i.status === 'completed').length;

  // Fallback Logic: If no hero item (all caught up), find the next best active protocol
  const fallbackItem = !heroItem && activeProtocols.length > 0 ? (() => {
      // Find first uncompleted active protocol not in secondary list
      const uncompleted = activeProtocols.filter(id => {
          const stats = protocolStats[id];
          return !stats?.lastCompletedDate?.startsWith(todayStr);
      });
      const nextId = uncompleted[0];
      if (nextId && PRACTICES[nextId]) {
          return { practice: PRACTICES[nextId] };
      }
      return null;
  })() : null;

  const handlePracticeAction = (item: GuidanceItem, action: 'start' | 'complete' | 'skip') => {
      if (action === 'start') {
          logPractice({ practiceId: item.practice.id, status: 'started' });
      } else if (action === 'skip') {
          logPractice({ practiceId: item.practice.id, status: 'skipped' });
          logSystemEvent(item.ruleId, 'skipped');
      } else if (action === 'complete') {
          setActiveReflectionItem(item);
      }
  };

  const handleReflectionSubmit = (reflection: 'calm' | 'neutral' | 'helpful' | 'difficult', note: string) => {
      if (activeReflectionItem) {
          logPractice({
              practiceId: activeReflectionItem.practice.id,
              status: 'completed',
              reflection,
              note
          });
          logSystemEvent(activeReflectionItem.ruleId, 'completed');
          setActiveReflectionItem(null);
      }
  };

  const handleHydrationLog = () => {
      if (!hydrationDone) {
          logPractice({
              practiceId: 'hydration_check',
              status: 'completed',
              note: 'Morning water with electrolytes'
          });
          setHydrationDone(true);
      }
  };

  // Helper for PSEM state visual
  const getEvolutionIndicator = () => {
      switch(evolution.currentState) {
          case 'momentum': return { label: 'Momentum', color: 'text-green-600 dark:text-green-400', icon: 'rocket_launch', bg: 'bg-green-100 dark:bg-green-900/30' };
          case 'progressing': return { label: 'Progressing', color: 'text-blue-600 dark:text-blue-400', icon: 'trending_up', bg: 'bg-blue-100 dark:bg-blue-900/30' };
          case 'struggling': return { label: 'Adapting', color: 'text-orange-600 dark:text-orange-400', icon: 'healing', bg: 'bg-orange-100 dark:bg-orange-900/30' };
          case 'plateau': return { label: 'Steady', color: 'text-purple-600 dark:text-purple-400', icon: 'horizontal_rule', bg: 'bg-purple-100 dark:bg-purple-900/30' };
          default: return { label: 'Calibrating', color: 'text-gray-600 dark:text-gray-400', icon: 'tune', bg: 'bg-gray-100 dark:bg-white/10' };
      }
  };
  const evo = getEvolutionIndicator();
  const firstName = userName?.split(' ')[0] || 'Friend';
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  // Safety Loading State: If protocols are empty but goal is selected, show skeleton.
  const isHydrating = activeProtocols.length === 0 && onboarding.selectedGoal;

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111812] dark:text-white h-screen overflow-hidden flex font-display selection:bg-primary/30 relative">
        
        <ReflectionModal 
            isOpen={!!activeReflectionItem} 
            onClose={() => {
                if (activeReflectionItem) {
                    logPractice({ practiceId: activeReflectionItem.practice.id, status: 'completed' });
                    logSystemEvent(activeReflectionItem.ruleId, 'completed');
                    setActiveReflectionItem(null);
                }
            }}
            onSubmit={handleReflectionSubmit}
        />

        {/* Mobile Navigation */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 p-4 flex justify-around shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <button className="flex flex-col items-center gap-1 text-primary transition-transform active:scale-90" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <span className="material-symbols-outlined">wb_sunny</span>
                <span className="text-xs font-medium">Daily</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors active:scale-90" onClick={() => navigate('/library')}>
                <span className="material-symbols-outlined">style</span>
                <span className="text-xs font-medium">Cards</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors active:scale-90" onClick={() => navigate('/check-in')}>
                <span className="material-symbols-outlined">check_circle</span>
                <span className="text-xs font-medium">Routine</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors active:scale-90" onClick={() => navigate('/settings')}>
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
                    <button className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-muted-green dark:bg-primary/10 text-gray-900 dark:text-white group transition-all relative overflow-hidden btn-premium shadow-none hover:shadow-sm" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                        <span className="material-symbols-outlined text-primary-dark dark:text-primary">wb_sunny</span>
                        <p className="text-sm font-semibold">Daily View</p>
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left group active:scale-95 duration-200" onClick={() => navigate('/library')}>
                        <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-900 dark:text-gray-500 dark:group-hover:text-white">style</span>
                        <p className="text-sm font-medium">Protocol Cards</p>
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left group active:scale-95 duration-200" onClick={() => navigate('/check-in')}>
                        <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-900 dark:text-gray-500 dark:group-hover:text-white">check_circle</span>
                        <p className="text-sm font-medium">Daily Check-In</p>
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left group active:scale-95 duration-200" onClick={() => navigate('/learning')}>
                        <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-900 dark:text-gray-500 dark:group-hover:text-white">menu_book</span>
                        <p className="text-sm font-medium">Learning</p>
                    </button>
                </div>
            </div>
            <div className="mt-auto p-6 border-t border-gray-100 dark:border-gray-800/50">
                <button onClick={() => navigate('/settings')} className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all w-full text-left active:scale-95 duration-200">
                    <span className="material-symbols-outlined text-gray-400 dark:text-gray-500">settings</span>
                    <p className="text-sm font-medium">Settings & Data</p>
                </button>
            </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 h-full overflow-y-auto relative scroll-smooth bg-background-light dark:bg-background-dark">
            <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 pb-32 lg:pb-12 flex flex-col gap-10">
                
                {/* 1. Header Zone */}
                <header className="flex flex-col gap-6">
                    <div className="flex flex-col sm:flex-row justify-between items-end gap-4">
                        <div className="flex flex-col gap-1">
                            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wide">{today}</p>
                            <h1 className="text-[#111812] dark:text-white text-3xl sm:text-4xl font-black tracking-tight leading-tight">Good {greeting}, {firstName}</h1>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${evo.bg} transition-colors duration-300`}>
                                <span className={`material-symbols-outlined text-[18px] ${evo.color}`}>{evo.icon}</span>
                                <span className={`text-xs font-bold uppercase tracking-wider ${evo.color}`}>{evo.label}</span>
                            </div>
                            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white dark:bg-surface-dark rounded-full shadow-sm border border-gray-100 dark:border-gray-800">
                                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                                <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Phase: {onboarding.selectedGoal ? onboarding.selectedGoal.charAt(0).toUpperCase() + onboarding.selectedGoal.slice(1) : 'Alignment'}</span>
                            </div>
                        </div>
                    </div>
                    
                    {/* Stability Mode Banner - Transparency Layer */}
                    {stabilityMode && (
                        <div className="flex items-center gap-3 p-4 bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/30 rounded-2xl animate-fade-in text-orange-800 dark:text-orange-200">
                            <span className="material-symbols-outlined text-orange-500">spa</span>
                            <div>
                                <p className="text-sm font-bold">Stability Mode Active</p>
                                <p className="text-xs opacity-90">Today’s guidance is intentionally simplified to help you stay steady.</p>
                            </div>
                        </div>
                    )}
                </header>

                {/* Timeline Visualizer */}
                <TimelineScrubber />

                {isHydrating ? (
                    // Skeleton Loading State when hydrating data (Prevents Empty State Flash)
                    <div className="w-full h-80 rounded-[2rem] skeleton"></div>
                ) : (
                    heroItem ? (
                        <>
                            {/* 2. Daily Guidance Card (Top Ranked Rule) */}
                            <section className="@container animate-fade-in-up animate-delay-100">
                                <div className={`group relative flex flex-col items-stretch justify-start rounded-[2rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white dark:bg-surface-dark border transition-all duration-500 hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1 ${heroItem.status === 'completed' ? 'border-primary/30 opacity-75' : 'border-white dark:border-gray-800'}`}>
                                    <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/10 rounded-[2rem] transition-colors duration-500 pointer-events-none z-20"></div>
                                    <div className="flex flex-col lg:flex-row h-full">
                                        <div className="w-full lg:w-5/12 min-h-[280px] lg:h-auto bg-center bg-no-repeat bg-cover relative transition-transform duration-700 group-hover:scale-105" style={{backgroundImage: `url("${heroItem.practice.bgImage}")`}}>
                                            <div className={`absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r ${heroItem.status === 'completed' ? 'from-primary/90 to-primary/40' : 'from-black/60 to-transparent'}`}></div>
                                            {heroItem.status === 'completed' ? (
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <div className="bg-white/20 backdrop-blur-md rounded-full p-4 border border-white/40 animate-scale-in">
                                                        <span className="material-symbols-outlined text-4xl text-white">check</span>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="absolute top-6 left-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20 text-xs font-semibold uppercase tracking-wide shadow-sm">
                                                    <span className="material-symbols-outlined text-[16px] animate-pulse-slow">{heroItem.practice.icon}</span>
                                                    Recommended Now
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex w-full lg:w-7/12 flex-col items-start justify-center gap-6 p-8 lg:p-10 relative bg-white dark:bg-surface-dark transition-colors">
                                            <div className="space-y-3">
                                                <h2 className="text-[#111812] dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em]">{heroItem.practice.title}</h2>
                                                <p className="text-gray-600 dark:text-gray-300 text-lg font-light leading-relaxed">
                                                    {heroItem.practice.description}
                                                </p>
                                            </div>
                                            <div className="w-full h-px bg-gray-100 dark:bg-gray-800"></div>
                                            {heroItem.status === 'pending' && (
                                                <div className="flex flex-wrap items-center justify-between w-full gap-4">
                                                    {/* INLINE EXPANDER: Why Today? */}
                                                    <details className="group/why relative">
                                                        <summary className="list-none cursor-pointer flex items-center gap-2 text-sm text-primary font-medium hover:text-primary-dark transition-colors select-none">
                                                            <span>Why today?</span>
                                                            <span className="material-symbols-outlined text-sm transition-transform duration-200 group-open/why:rotate-180">expand_more</span>
                                                        </summary>
                                                        <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-xl rounded-xl p-4 z-30 animate-scale-in origin-top-left">
                                                            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                                                                {heroItem.contextReason || "Based on your current circadian phase and goals."}
                                                            </p>
                                                            {heroItem.selectionReason?.triggerType === 'recovery' && (
                                                                <div className="mt-2 text-[10px] uppercase font-bold text-orange-500 tracking-wider">Recovery Signal Active</div>
                                                            )}
                                                        </div>
                                                    </details>

                                                    <div className="flex gap-3 ml-auto">
                                                        <button onClick={() => handlePracticeAction(heroItem, 'skip')} className="btn-premium px-4 py-2 text-sm font-medium text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5 rounded-xl transition-colors">Skip</button>
                                                        <button onClick={() => handlePracticeAction(heroItem, 'complete')} className="btn-premium flex items-center gap-2 text-primary font-medium text-sm hover:text-primary-dark transition-colors group/btn bg-primary/10 hover:bg-primary/20 px-6 py-2 rounded-xl">
                                                            Start Session
                                                            <span className="material-symbols-outlined text-[18px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                            {heroItem.status === 'completed' && (
                                                <div className="inline-flex items-center gap-2 text-green-600 dark:text-green-400 font-bold bg-green-50 dark:bg-green-900/20 px-4 py-2 rounded-lg animate-fade-in">
                                                    <span className="material-symbols-outlined text-lg">verified</span>
                                                    Completed for today
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* 3. Why This Matters Today (Context of Top Rule) */}
                            {heroItem.status === 'pending' && narrative && (
                                <section className="animate-in slide-in-from-bottom-2 fade-in duration-500 animate-delay-200">
                                    <div className="bg-gradient-to-br from-muted-green to-white dark:from-primary/5 dark:to-surface-dark rounded-3xl p-1 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-primary/10 relative overflow-hidden group card-hover">
                                        <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/10 transition-colors duration-700"></div>
                                        <div className="flex flex-col md:flex-row items-center gap-6 p-6 md:p-8 bg-white/40 dark:bg-surface-dark/40 backdrop-blur-sm rounded-[1.25rem]">
                                            <div className="flex-shrink-0 relative">
                                                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-surface-dark flex items-center justify-center text-primary shadow-sm border border-white/50 dark:border-white/5 animate-float">
                                                    <span className="material-symbols-outlined text-4xl">light_mode</span>
                                                </div>
                                                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold border-2 border-white dark:border-surface-dark">!</div>
                                            </div>
                                            <div className="flex-1 space-y-2 text-center md:text-left">
                                                <div className="flex items-center justify-center md:justify-start gap-2">
                                                    <h3 className="text-sm font-bold uppercase tracking-wider text-primary/80 dark:text-primary">{narrative.headline}</h3>
                                                    {geminiNarrative && (
                                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-[10px] font-bold text-indigo-600 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800">
                                                            <span className="material-symbols-outlined text-[10px]">auto_awesome</span>
                                                            AI Personalized
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-xl md:text-2xl font-medium text-[#111812] dark:text-white leading-tight">
                                                    "{geminiNarrative || narrative.message}"
                                                </p>
                                                <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base max-w-2xl">
                                                    {heroItem.contextReason}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            )}
                        </>
                    ) : (
                        <div className="text-center p-10 bg-white dark:bg-surface-dark rounded-3xl border border-gray-100 dark:border-gray-800 animate-fade-in-up">
                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600 dark:text-green-400">
                                <span className="material-symbols-outlined text-3xl">check</span>
                            </div>
                            <h2 className="text-xl font-bold text-[#111812] dark:text-white mb-2">All Caught Up</h2>
                            <p className="text-gray-500 mb-6">You've completed your key protocols for this time block.</p>
                            
                            {/* Fallback Suggestion */}
                            {fallbackItem && (
                                <div className="max-w-md mx-auto bg-gray-50 dark:bg-white/5 rounded-2xl p-4 flex items-center gap-4 text-left">
                                    <div className="h-12 w-12 rounded-xl bg-white dark:bg-surface-dark flex items-center justify-center text-gray-400 shadow-sm">
                                        <span className="material-symbols-outlined">{fallbackItem.practice.icon}</span>
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-xs font-bold text-gray-400 uppercase">Coming Up Next</p>
                                        <p className="text-sm font-bold text-[#111812] dark:text-white">{fallbackItem.practice.title}</p>
                                    </div>
                                    <button 
                                        onClick={() => navigate(`/library/${fallbackItem.practice.id}`)}
                                        className="text-xs font-bold text-primary hover:underline"
                                    >
                                        View
                                    </button>
                                </div>
                            )}
                        </div>
                    )
                )}

                {/* 4. Active Practices / Routines */}
                <div className="flex items-end justify-between pt-2 animate-fade-in-up animate-delay-300">
                    <div>
                        <h2 className="text-[#111812] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">Suggested Actions</h2>
                        <p className="text-sm text-gray-500 mt-1">Personalized based on your {onboarding.selectedGoal} goal</p>
                    </div>
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">{completedCount} of {allVisibleItems.length} completed</span>
                </div>

                <div className="flex flex-col gap-6">
                    {/* Dynamic Action Cards */}
                    {secondaryItems.map((item, index) => (
                        <div key={index} className={`rounded-3xl bg-white dark:bg-surface-dark shadow-[0_2px_8px_rgba(0,0,0,0.04)] border transition-all duration-300 ease-out ${item.status === 'completed' ? 'border-primary/20 opacity-60' : 'border-gray-100 dark:border-gray-800 hover:border-primary/20 hover:shadow-premium-hover hover:-translate-y-1'} overflow-hidden animate-fade-in-up`} style={{ animationDelay: `${(index + 3) * 100}ms` }}>
                            <div className="flex flex-col md:flex-row">
                                <div className="w-full md:w-48 h-48 md:h-auto bg-cover bg-center shrink-0 relative" style={{backgroundImage: `url("${item.practice.bgImage}")`}}>
                                    {item.status === 'completed' && (
                                        <div className="absolute inset-0 bg-primary/80 flex items-center justify-center animate-fade-in">
                                            <span className="material-symbols-outlined text-white text-3xl">check</span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 p-6 flex flex-col gap-4">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400">{item.practice.category}</span>
                                            </div>
                                            <h3 className={`text-lg font-bold ${item.status === 'completed' ? 'text-gray-500 line-through decoration-2 decoration-gray-300' : 'text-[#111812] dark:text-white'}`}>{item.practice.title}</h3>
                                        </div>
                                        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                                            <span className="material-symbols-outlined">more_horiz</span>
                                        </button>
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                                        {item.practice.description}
                                    </p>
                                    {item.status === 'pending' && (
                                        <div className="flex items-center gap-3 pt-2">
                                            <button onClick={() => handlePracticeAction(item, 'complete')} className="flex-1 max-w-[140px] btn-premium flex items-center justify-center rounded-xl h-9 gap-2 bg-primary hover:bg-primary-dark text-[#111812] text-sm font-semibold transition-colors shadow-sm shadow-primary/20">
                                                <span className="material-symbols-outlined text-[18px]">check</span>
                                                <span>Mark Done</span>
                                            </button>
                                            <button onClick={() => navigate(`/library/${item.ruleId.replace('rule_', '')}`)} className="flex-1 max-w-[140px] btn-premium flex items-center justify-center rounded-xl h-9 gap-2 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 hover:border-primary/50 text-[#111812] dark:text-white text-sm font-semibold transition-colors">
                                                <span>Details</span>
                                            </button>
                                            <button onClick={() => handlePracticeAction(item, 'skip')} className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">Skip</button>
                                        </div>
                                    )}
                                    <details className="group mt-2 border-t border-gray-100 dark:border-gray-800 pt-3">
                                        <summary className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-gray-500 hover:text-primary transition-colors select-none w-fit">
                                            <span className="material-symbols-outlined text-[18px] transition-transform duration-300 group-open:rotate-180">expand_more</span>
                                            <span>Why &amp; Insights</span>
                                        </summary>
                                        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                            <div className="space-y-2">
                                                <h4 className="text-xs uppercase font-bold text-gray-400">Science Insight</h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                                                    {item.insight}
                                                </p>
                                            </div>
                                            <div className="bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30 flex gap-3">
                                                <span className="material-symbols-outlined text-blue-500 text-[20px] shrink-0">psychology_alt</span>
                                                <div className="space-y-1">
                                                    <h4 className="text-xs uppercase font-bold text-blue-600 dark:text-blue-400">Why chosen for you</h4>
                                                    <p className="text-xs text-blue-800 dark:text-blue-200 leading-relaxed">
                                                        {item.contextReason}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </details>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Hydration Check (Persistent) */}
                    <div className="flex flex-col md:col-span-2 rounded-3xl bg-muted-green dark:bg-primary/5 p-6 shadow-sm border border-primary/10 transition-all duration-300 hover:shadow-md animate-fade-in-up animate-delay-500">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div className="flex items-start gap-5">
                                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-surface-dark flex items-center justify-center text-primary flex-shrink-0 shadow-sm">
                                    <span className="material-symbols-outlined">water_drop</span>
                                </div>
                                <div className="flex flex-col">
                                    <h3 className="text-[#111812] dark:text-white text-lg font-bold">Hydration Check</h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 leading-relaxed max-w-md">Have you had a glass of water with a pinch of sea salt? Essential for electrolyte balance.</p>
                                </div>
                            </div>
                            <button 
                                onClick={handleHydrationLog}
                                disabled={hydrationDone}
                                className={`sm:self-center self-end min-w-[120px] btn-premium flex items-center justify-center rounded-xl h-10 gap-2 text-sm font-semibold shadow-sm transition-all border ${hydrationDone ? 'bg-primary/10 border-primary/20 text-primary cursor-default opacity-80' : 'bg-white dark:bg-surface-dark text-[#111812] dark:text-white border-gray-100 dark:border-gray-800 hover:shadow-md'}`}
                            >
                                {hydrationDone ? (
                                    <>
                                        <span className="material-symbols-outlined text-[18px]">check</span>
                                        <span>Done</span>
                                    </>
                                ) : (
                                    <span>Mark Done</span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                <footer className="mt-auto border-t border-gray-200 dark:border-gray-800 pt-8 animate-fade-in-up animate-delay-500">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs text-gray-400 dark:text-gray-500">
                        <p className="max-w-3xl leading-relaxed">
                            <strong className="font-bold text-gray-500 dark:text-gray-400 block mb-1">Medical Disclaimer</strong> 
                            This application provides general wellness information and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider.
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

export default Dashboard;
