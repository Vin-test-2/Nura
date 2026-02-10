
import { 
    UserHistory, 
    DailyMetric, 
    MomentumState, 
    ProtocolStats, 
    WeeklyReflection, 
    Insight 
} from '../types';
import { INSIGHT_TEMPLATES, PATTERN_RULES } from '../data/insightRules';
import { PRACTICES } from '../data/knowledgeBase';

export class InsightReflectionEngine {

    /**
     * Main Entry Point: Generate Weekly Reflection
     */
    static generateWeeklyReflection(
        history: UserHistory,
        metrics: DailyMetric[],
        momentum: MomentumState,
        activeProtocols: string[]
    ): WeeklyReflection {
        
        const now = new Date();
        const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        const twoWeeksAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);

        // 1. Data Slicing
        const thisWeekLogs = this.getLogsInRange(history, oneWeekAgo, now);
        const lastWeekLogs = this.getLogsInRange(history, twoWeeksAgo, oneWeekAgo);
        
        // 2. Metric Analysis
        const consistencyScore = this.calculateConsistency(thisWeekLogs, activeProtocols.length);
        const lastWeekConsistency = this.calculateConsistency(lastWeekLogs, activeProtocols.length);
        const consistencyDelta = consistencyScore - lastWeekConsistency;

        // 3. Insight Generation
        const insights: Insight[] = [];

        // A. Consistency Insight
        if (consistencyScore >= PATTERN_RULES.high_adherence_threshold) {
            insights.push(this.createInsightFromTemplate('consistency_high', { rate: Math.round(consistencyScore * 100) }, 10));
        } else if (consistencyDelta >= PATTERN_RULES.improvement_threshold) {
            insights.push(this.createInsightFromTemplate('consistency_improving', { delta: Math.round(consistencyDelta * 100) }, 9));
        } else if (consistencyScore <= PATTERN_RULES.low_adherence_threshold) {
            const block = this.findFrictionTimeBlock(thisWeekLogs);
            insights.push(this.createInsightFromTemplate('consistency_low', { timeblock: block || 'afternoon' }, 10));
        }

        // B. Friction Detection
        const frictionMap = this.analyzeProtocolFriction(thisWeekLogs);
        const topFrictionId = Object.keys(frictionMap).sort((a, b) => frictionMap[b] - frictionMap[a])[0];
        if (topFrictionId && frictionMap[topFrictionId] >= PATTERN_RULES.significant_friction_count) {
            const protocol = PRACTICES[topFrictionId];
            if (protocol) {
                insights.push({
                    id: 'friction_specific',
                    type: 'friction',
                    title: `Resistance with ${protocol.title}`,
                    description: `This was skipped ${frictionMap[topFrictionId]} times this week.`,
                    actionable: `Try reducing the duration or moving it to a different time.`,
                    priority: 8
                });
            }
        }

        // C. Momentum/Recovery
        if (momentum.status === 'recovery') {
            insights.push(this.createInsightFromTemplate('recovery_detected', {}, 9));
        }

        // 4. Sort and Select Top Insights
        const sortedInsights = insights.sort((a, b) => b.priority - a.priority);
        const topInsight = sortedInsights[0] || this.createFallbackInsight();
        const secondaryInsights = sortedInsights.slice(1, 3);

        // 5. Trend Calculation (Simple Avg)
        const getTrend = (key: keyof DailyMetric) => {
            const curr = this.avgMetric(metrics, key, oneWeekAgo, now);
            const prev = this.avgMetric(metrics, key, twoWeeksAgo, oneWeekAgo);
            if (curr > prev + 0.5) return 'up';
            if (curr < prev - 0.5) return 'down';
            return 'flat';
        };

        return {
            startDate: oneWeekAgo.toISOString(),
            endDate: now.toISOString(),
            consistencyScore: Math.round(consistencyScore * 100),
            topInsight,
            secondaryInsights,
            reinforcementMessage: this.getReinforcement(consistencyScore, momentum.status),
            trends: {
                sleep: getTrend('sleepQuality'),
                energy: getTrend('energyLevel'),
                stress: getTrend('stressLevel') // Note: for stress, 'up' might be bad contextually, but here strictly numeric
            }
        };
    }

    // --- Helpers ---

    private static getLogsInRange(history: UserHistory, start: Date, end: Date) {
        return history.practiceLog.filter(l => {
            const d = new Date(l.date);
            return d >= start && d < end;
        });
    }

    private static calculateConsistency(logs: any[], protocolCount: number): number {
        if (protocolCount === 0) return 0;
        const days = 7;
        const expectedCompletions = protocolCount * days; // Simplified model
        const completions = logs.filter(l => l.status === 'completed').length;
        // Cap at 1.0
        return Math.min(1, completions / (expectedCompletions || 1));
    }

    private static findFrictionTimeBlock(logs: any[]): string | null {
        // Simplified heuristic: check morning vs evening skips
        // Real implementation would look at protocol metadata for timing
        return 'evenings'; // Placeholder for deterministic logic
    }

    private static analyzeProtocolFriction(logs: any[]): Record<string, number> {
        const counts: Record<string, number> = {};
        logs.filter(l => l.status === 'skipped').forEach(l => {
            counts[l.practiceId] = (counts[l.practiceId] || 0) + 1;
        });
        return counts;
    }

    private static avgMetric(metrics: DailyMetric[], key: keyof DailyMetric, start: Date, end: Date): number {
        const relevant = metrics.filter(m => {
            const d = new Date(m.date);
            return d >= start && d < end;
        });
        if (relevant.length === 0) return 3; // Default neutral
        return relevant.reduce((a, b) => a + (b[key] as number), 0) / relevant.length;
    }

    private static createInsightFromTemplate(templateId: keyof typeof INSIGHT_TEMPLATES, vars: Record<string, any>, priority: number): Insight {
        const t = INSIGHT_TEMPLATES[templateId];
        let desc = t.insight;
        Object.keys(vars).forEach(k => {
            desc = desc.replace(`{{${k}}}`, String(vars[k]));
        });
        
        let actionable = t.adjustment;
        if (vars.timeblock) actionable = actionable.replace('{{timeblock}}', vars.timeblock);

        return {
            id: templateId,
            type: templateId.includes('friction') ? 'friction' : 'consistency',
            title: t.positive,
            description: desc,
            actionable: actionable,
            priority
        };
    }

    private static createFallbackInsight(): Insight {
        return {
            id: 'fallback',
            type: 'consistency',
            title: "Steady progress.",
            description: "You're collecting data. Keep going to unlock deeper insights.",
            actionable: "Complete your daily check-ins.",
            priority: 0
        };
    }

    private static getReinforcement(score: number, status: string): string {
        if (status === 'momentum' || score > 0.8) return "You're unstoppable. Great work.";
        if (status === 'struggling') return "Be gentle with yourself. Consistency takes time.";
        return "Every small action counts. Keep showing up.";
    }
}
