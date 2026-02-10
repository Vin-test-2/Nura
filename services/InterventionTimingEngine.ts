
import { 
    CircadianPhase, 
    InterventionSuggestion, 
    DailyMetric, 
    UserStateGraph,
    ProtocolStats 
} from '../types';
import { TIMING_RULES } from '../data/timingRules';

// Default wake time if not calibrated (7:00 AM)
const DEFAULT_WAKE_HOUR = 7;

export class InterventionTimingEngine {

    /**
     * 1. Determine User's Current Circadian Phase
     * Uses system time relative to user's wake time.
     */
    static getCircadianPhase(wakeHour: number = DEFAULT_WAKE_HOUR): CircadianPhase {
        const now = new Date();
        const currentHour = now.getHours() + (now.getMinutes() / 60);
        
        // Normalize time relative to wake
        let hoursAwake = currentHour - wakeHour;
        if (hoursAwake < 0) hoursAwake += 24; 

        // Fix: Handle pre-wake early morning (e.g. 5am-7am) as Morning instead of Evening
        // If hoursAwake is > 20 (meaning 20+ hours since "yesterday's" wake), it's likely early morning today.
        if (hoursAwake > 20) return 'morning';

        if (hoursAwake < 4) return 'morning';
        if (hoursAwake < 9) return 'midday'; // Extended midday slightly
        if (hoursAwake < 13) return 'dip';   // Extended dip
        return 'evening';
    }

    /**
     * 2. Calculate Timing Score for a Protocol
     * Returns a score (0-100) indicating how urgent/appropriate this protocol is RIGHT NOW.
     */
    static calculateTimingScore(
        protocolId: string,
        currentPhase: CircadianPhase,
        dailySignals: DailyMetric | undefined,
        userGraph: UserStateGraph,
        stats: ProtocolStats
    ): InterventionSuggestion {
        const rule = TIMING_RULES[protocolId];
        let score = 50; // Base score
        let justification = "Generally beneficial.";
        let triggerType: InterventionSuggestion['triggerType'] = 'schedule';

        // A. Constraint Check (Hard Fail)
        if (rule && rule.hardConstraint && rule.hardConstraint !== currentPhase) {
            return {
                protocolId,
                recommendedPhase: rule.preferredPhase[0],
                timingScore: 0,
                urgency: 'low',
                justification: `Wrong time of day. Best for ${rule.preferredPhase[0]}.`,
                triggerType: 'schedule'
            };
        }

        // B. Circadian Match (+30)
        if (rule && rule.preferredPhase.includes(currentPhase)) {
            score += 30;
            justification = `Perfect timing for the ${currentPhase} window.`;
        } else {
            // Penalty for off-phase reduced to allow visibility if nothing else matches
            score -= 10; 
        }

        // C. Reactive Signals (+40)
        if (rule && rule.isReactive && dailySignals) {
            // Stress Logic
            if (dailySignals.stressLevel >= 4) {
                if (['physiological_sigh', 'nsdr', 'cold_exposure'].includes(protocolId)) {
                    score += 40;
                    justification = "High stress detected. This will help regulate.";
                    triggerType = 'recovery';
                }
            }
            // Energy Dip Logic
            if (dailySignals.energyLevel <= 2 && (currentPhase === 'dip' || currentPhase === 'midday')) {
                if (['nsdr', 'cold_exposure', 'physiological_sigh'].includes(protocolId)) {
                    score += 35;
                    justification = "Energy dip detected. Use this to reset.";
                    triggerType = 'recovery';
                }
            }
        }

        // D. Friction History (Graph) (+20)
        const energyNode = userGraph.nodes['energy_stability'];
        if (energyNode && energyNode.baselineValue < 40 && currentPhase === 'dip') {
            if (['nsdr', 'zone2_cardio'].includes(protocolId)) {
                score += 20;
                justification = "You often dip at this time. Pre-empt the crash.";
                triggerType = 'friction';
            }
        }

        // E. Recency Penalty (-50)
        const today = new Date().toISOString().split('T')[0];
        if (stats && stats.lastCompletedDate && stats.lastCompletedDate.startsWith(today)) {
            score = -100; // Already done
            justification = "Completed today.";
        }

        return {
            protocolId,
            recommendedPhase: rule ? rule.preferredPhase[0] : 'morning',
            timingScore: Math.max(0, score),
            urgency: score > 80 ? 'high' : score > 50 ? 'medium' : 'low',
            justification,
            triggerType
        };
    }

    /**
     * 3. Orchestrator: Get Sorted Interventions
     */
    static getOptimalInterventions(
        activeProtocols: string[],
        dailySignals: DailyMetric | undefined,
        userGraph: UserStateGraph,
        allStats: Record<string, ProtocolStats>
    ): InterventionSuggestion[] {
        const currentPhase = this.getCircadianPhase();

        const suggestions = activeProtocols.map(id => {
            const stats = allStats[id] || { completionsCount: 0, skippedCount: 0, ignoredCount: 0, lastCompletedDate: null, lastShownDate: null };
            return this.calculateTimingScore(id, currentPhase, dailySignals, userGraph, stats);
        });

        // Filter out completed or negative scores and sort by score descending
        return suggestions
            .filter(s => s.timingScore > 0)
            .sort((a, b) => b.timingScore - a.timingScore);
    }
}
