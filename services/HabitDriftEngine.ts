
import { 
    UserDriftState, 
    UserHistory, 
    HabitBaseline, 
    HabitDriftState,
    DriftLevel
} from '../types';

export class HabitDriftEngine {

    static initialize(): UserDriftState {
        return {
            baselines: {},
            drifts: {},
            lastComputeDate: new Date().toISOString()
        };
    }

    /**
     * Compute Drift State from History
     * 1. Establish Baselines (Rolling 30 day avg)
     * 2. Compare Recent (7 day avg) vs Baseline
     * 3. Classify Drift Severity
     */
    static analyzeDrift(
        currentDriftState: UserDriftState,
        history: UserHistory,
        activeProtocols: string[]
    ): UserDriftState {
        const now = new Date();
        const baselines: Record<string, HabitBaseline> = {};
        const drifts: Record<string, HabitDriftState> = {};

        activeProtocols.forEach(protocolId => {
            // 1. Calculate Baselines
            const logs = history.practiceLog.filter(l => l.practiceId === protocolId && l.status === 'completed');
            
            // Helper to get rate in window
            const getRate = (days: number) => {
                const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
                const count = logs.filter(l => new Date(l.date) >= cutoff).length;
                return Math.min(1, count / days); // Daily completion rate
            };

            const rolling30 = getRate(30);
            const rolling14 = getRate(14);
            const rolling7 = getRate(7);

            // Calculate days since last completion
            const lastLog = logs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
            let daysSinceLast = 999;
            if (lastLog) {
                daysSinceLast = (now.getTime() - new Date(lastLog.date).getTime()) / (1000 * 60 * 60 * 24);
            }

            baselines[protocolId] = {
                protocolId,
                baselineFrequency: rolling30 * 7, // estimated weekly frequency
                rolling14DayRate: rolling14,
                rolling30DayRate: rolling30,
                lastCompletionDate: lastLog ? lastLog.date : null,
                daysSinceLast: Math.floor(daysSinceLast)
            };

            // 2. Detect Drift
            // Only calc drift if habit is established (at least 1 completion ever, and baseline > 0)
            if (rolling30 > 0.1) { 
                // Consistency Drift: Difference between baseline (30d) and recent (7d)
                const driftDelta = rolling30 - rolling7;
                
                // Recency Drift Factor: If days since last > (typical gap * 2)
                // typical gap = 1 / rolling30
                const typicalGap = 1 / (rolling30 || 1);
                let recencyFactor = 0;
                if (daysSinceLast > typicalGap * 2.5) {
                    recencyFactor = 0.3; // Significant penalty for extended break
                }

                const totalDriftScore = Math.max(0, driftDelta + recencyFactor);
                
                // 3. Classify
                let driftLevel: DriftLevel = 'STABLE';
                
                // Deterministic Thresholds
                if (totalDriftScore > 0.4) driftLevel = 'SEVERE_DRIFT';
                else if (totalDriftScore > 0.2) driftLevel = 'MODERATE_DRIFT';
                else if (totalDriftScore > 0.1) driftLevel = 'EARLY_DRIFT';

                if (driftLevel !== 'STABLE') {
                    drifts[protocolId] = {
                        protocolId,
                        driftLevel,
                        driftScore: Math.round(totalDriftScore * 100),
                        detectionTimestamp: new Date().toISOString()
                    };
                }
            }
        });

        return {
            baselines,
            drifts,
            lastComputeDate: new Date().toISOString()
        };
    }

    /**
     * Get Stabilization Strategy for Guidance Engine
     * Returns weighting boost and context message based on drift level.
     */
    static getStabilizationStrategy(drift: HabitDriftState | undefined): { weightBoost: number, context: string | null } {
        if (!drift) return { weightBoost: 0, context: null };

        switch (drift.driftLevel) {
            case 'EARLY_DRIFT':
                return {
                    weightBoost: 10,
                    context: "A gentle nudge to keep your rhythm."
                };
            case 'MODERATE_DRIFT':
                return {
                    weightBoost: 25,
                    context: "Resurfaced to help stabilize your consistency."
                };
            case 'SEVERE_DRIFT':
                return {
                    weightBoost: 40,
                    context: "Re-entry focus: Let's get back on track with a small step."
                };
            default:
                return { weightBoost: 0, context: null };
        }
    }
}
