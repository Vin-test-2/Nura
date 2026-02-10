
import { 
    UserCognitiveState, 
    CognitiveLoadLevel, 
    UserHistory, 
    ProtocolStats, 
    DailyMetric 
} from '../types';

export class CognitiveLoadEngine {

    static initialize(): UserCognitiveState {
        return {
            loadScore: 20, // Default low
            loadLevel: 'LOW',
            timestamp: new Date().toISOString(),
            activeSuppression: false,
            stabilityMode: false
        };
    }

    /**
     * Calculate the Cognitive Load Score (CLS)
     * Deterministic formula based on behavioral and state signals.
     */
    static calculateLoad(
        history: UserHistory,
        activeProtocols: string[],
        stats: Record<string, ProtocolStats>,
        todaysMetrics: DailyMetric | undefined
    ): UserCognitiveState {
        
        // 1. Normalize Inputs (0-1 Scale relative to expected thresholds)
        
        // Active Protocols (Normal: 4-6, High: 10+)
        const activeScore = Math.min(1, activeProtocols.length / 10);

        // Pending Actions (Approximation: active count vs completed today)
        const today = new Date().toISOString().split('T')[0];
        const completedToday = history.practiceLog.filter(l => l.date.startsWith(today) && l.status === 'completed').length;
        const pendingCount = Math.max(0, activeProtocols.length - completedToday);
        const pendingScore = Math.min(1, pendingCount / 6);

        // Interventions / Interactions Today (Proxy: Ignored counts updated recently)
        let interventionCount = 0;
        let missedCount = 0;
        Object.values(stats).forEach(s => {
            if (s.lastShownDate?.startsWith(today)) interventionCount++;
            if (s.lastShownDate?.startsWith(today) && s.skippedCount > 0) missedCount++; // Rough heuristic for today's skips
        });
        const interventionScore = Math.min(1, interventionCount / 8);
        const missedScore = Math.min(1, missedCount / 3);

        // Low Energy Modifier (1-5 scale, 1 is bad. Invert.)
        let lowEnergyScore = 0;
        if (todaysMetrics) {
            // Energy 1 -> 1.0, Energy 3 -> 0.5, Energy 5 -> 0.0
            lowEnergyScore = Math.max(0, (5 - todaysMetrics.energyLevel) / 4);
        }

        // Interaction Density (Proxy: Active + Pending combined load)
        const interactionDensity = Math.min(1, (activeProtocols.length + pendingCount) / 12);

        // 2. Weighted Formula
        // CLS = (active * 0.20) + (pending * 0.20) + (interventions * 0.15) + (missed * 0.15) + (low_energy * 0.15) + (density * 0.15)
        const rawScore = 
            (activeScore * 0.20) +
            (pendingScore * 0.20) +
            (interventionScore * 0.15) +
            (missedScore * 0.15) +
            (lowEnergyScore * 0.15) +
            (interactionDensity * 0.15);

        const loadScore = Math.round(rawScore * 100);

        // 3. Classify Level
        let loadLevel: CognitiveLoadLevel = 'LOW';
        let stabilityMode = false;
        let activeSuppression = false;

        if (loadScore >= 80) {
            loadLevel = 'OVERLOAD';
            stabilityMode = true;
            activeSuppression = true;
        } else if (loadScore >= 60) {
            loadLevel = 'HIGH';
            activeSuppression = true;
        } else if (loadScore >= 40) {
            loadLevel = 'MODERATE';
            activeSuppression = true;
        }

        return {
            loadScore,
            loadLevel,
            timestamp: new Date().toISOString(),
            activeSuppression,
            stabilityMode
        };
    }

    /**
     * Govern Delivery: Filter and Slice the Guidance Stack
     * This acts as a valve, reducing the flow of information based on load.
     */
    static governDelivery(
        candidates: any[], // The sorted list of guidance items from GuidanceEngine
        loadState: UserCognitiveState
    ): { filteredCandidates: any[], isReduced: boolean } {
        
        let filtered = [...candidates];
        const initialCount = filtered.length;

        switch (loadState.loadLevel) {
            case 'LOW':
                // Normal flow, no reduction
                break;

            case 'MODERATE':
                // Slight reduction (-20%), Suppress optional/learning
                // We keep top 80% (approx)
                if (filtered.length > 2) {
                    const keepCount = Math.ceil(filtered.length * 0.8);
                    filtered = filtered.slice(0, keepCount);
                }
                break;

            case 'HIGH':
                // Reduce count (-40%), Prioritize high-impact only
                // Keep top 60%
                if (filtered.length > 1) {
                    const keepCount = Math.ceil(filtered.length * 0.6);
                    filtered = filtered.slice(0, keepCount);
                }
                // Filter out non-essential (e.g. low priority scores < 60 unless it's Recovery)
                filtered = filtered.filter(c => c.score > 60 || c.triggerType === 'recovery');
                break;

            case 'OVERLOAD':
                // Stability Mode: 1 Core + 1 Recovery only
                // Find top 'schedule' (core) and top 'recovery'
                const core = filtered.find(c => c.triggerType !== 'recovery');
                const recovery = filtered.find(c => c.triggerType === 'recovery');
                
                const stableSet = [];
                if (core) stableSet.push(core);
                if (recovery) stableSet.push(recovery);
                
                // If no specific types found, just take top 1
                if (stableSet.length === 0 && filtered.length > 0) {
                    stableSet.push(filtered[0]);
                }
                
                filtered = stableSet;
                break;
        }

        return {
            filteredCandidates: filtered,
            isReduced: filtered.length < initialCount || loadState.loadLevel === 'OVERLOAD'
        };
    }
}
