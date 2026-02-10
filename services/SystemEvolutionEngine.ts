
import { 
    SystemEvolutionState, 
    SystemPerformanceLog, 
    RuleEffectivenessMetric, 
    EvolutionRecommendation,
    MomentumState,
    UserCognitiveState
} from '../types';
import { RULES } from '../data/knowledgeBase';

export class SystemEvolutionEngine {

    static initialize(): SystemEvolutionState {
        return {
            performanceLogs: [],
            ruleMetrics: {},
            recommendations: [],
            lastAnalysis: new Date().toISOString()
        };
    }

    /**
     * Log a user interaction with a rule/protocol.
     */
    static logInteraction(
        currentState: SystemEvolutionState,
        ruleId: string,
        outcome: 'completed' | 'skipped' | 'ignored',
        momentum: MomentumState,
        cognitiveLoad: UserCognitiveState
    ): SystemEvolutionState {
        const log: SystemPerformanceLog = {
            ruleId,
            triggeredAt: new Date().toISOString(),
            outcome,
            userStateBefore: {
                momentum: momentum.score,
                load: cognitiveLoad.loadLevel
            }
            // userStateAfter is populated by next analysis run or inferred
        };

        return {
            ...currentState,
            performanceLogs: [log, ...currentState.performanceLogs].slice(0, 1000) // Keep last 1000
        };
    }

    /**
     * Core Analysis: Evaluate Rules and Generate Insights
     */
    static analyzeSystem(currentState: SystemEvolutionState): SystemEvolutionState {
        const { performanceLogs } = currentState;
        const metrics: Record<string, RuleEffectivenessMetric> = {};
        const recommendations: EvolutionRecommendation[] = [];

        // 1. Group logs by Rule ID
        const ruleGroups: Record<string, SystemPerformanceLog[]> = {};
        performanceLogs.forEach(log => {
            if (!ruleGroups[log.ruleId]) ruleGroups[log.ruleId] = [];
            ruleGroups[log.ruleId].push(log);
        });

        // 2. Compute Metrics for each Rule
        Object.keys(ruleGroups).forEach(ruleId => {
            const logs = ruleGroups[ruleId];
            const count = logs.length;
            
            const completed = logs.filter(l => l.outcome === 'completed').length;
            const acceptanceRate = count > 0 ? completed / count : 0;

            // Avg load when triggered (1=Low, 2=Mod, 3=High, 4=Overload)
            const loadMap: Record<string, number> = { 'LOW': 1, 'MODERATE': 2, 'HIGH': 3, 'OVERLOAD': 4 };
            const avgLoad = logs.reduce((sum, l) => sum + loadMap[l.userStateBefore.load], 0) / count;

            // Momentum Impact (Heuristic: Completed items usually boost momentum)
            // Real system would look at momentum delta. Here we map completion to positive impact.
            const adherenceImpact = (completed * 5) - ((count - completed) * 2);

            // Categorize
            let category: RuleEffectivenessMetric['category'] = 'NEUTRAL';
            if (acceptanceRate > 0.7 && avgLoad < 3) category = 'HIGH_IMPACT';
            else if (acceptanceRate > 0.5 && avgLoad >= 3) category = 'STABILIZATION'; // High load but accepted
            else if (acceptanceRate < 0.3) category = 'LOW_ENGAGEMENT';
            else if (avgLoad > 3.5) category = 'OVERLOAD_RISK';

            metrics[ruleId] = {
                ruleId,
                triggerCount: count,
                acceptanceRate,
                adherenceImpact,
                cognitiveCost: avgLoad,
                category
            };

            // 3. Generate Micro-Recommendations
            if (category === 'LOW_ENGAGEMENT' && count > 5) {
                recommendations.push({
                    id: `rec_low_${ruleId}`,
                    ruleId,
                    issueDetected: 'Consistently ignored by users.',
                    suggestion: 'Deprecate or rewrite the intervention copy to be more compelling.',
                    confidence: 85,
                    impactType: 'RETENTION'
                });
            }

            if (category === 'OVERLOAD_RISK') {
                recommendations.push({
                    id: `rec_over_${ruleId}`,
                    ruleId,
                    issueDetected: 'Triggered primarily during high cognitive load.',
                    suggestion: 'Restrict this rule to lower-load contexts or simplify the protocol.',
                    confidence: 90,
                    impactType: 'SAFETY'
                });
            }

            if (category === 'HIGH_IMPACT') {
                // If it's high impact but rarely shown?
                // For now, just flag it as a winner
                recommendations.push({
                    id: `rec_win_${ruleId}`,
                    ruleId,
                    issueDetected: 'Strong adherence driver.',
                    suggestion: 'Consider increasing priority to surface this "Anchor Habit" more often.',
                    confidence: 75,
                    impactType: 'ADHERENCE'
                });
            }
        });

        // 4. Missing Rules Check
        // Are there rules defined in data but never logged?
        RULES.forEach(r => {
            if (!metrics[r.id]) {
                metrics[r.id] = {
                    ruleId: r.id,
                    triggerCount: 0,
                    acceptanceRate: 0,
                    adherenceImpact: 0,
                    cognitiveCost: 0,
                    category: 'NEUTRAL'
                };
            }
        });

        return {
            ...currentState,
            ruleMetrics: metrics,
            recommendations: recommendations.slice(0, 10), // Top 10 insights
            lastAnalysis: new Date().toISOString()
        };
    }
}
