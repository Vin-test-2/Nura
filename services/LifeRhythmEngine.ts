
import { 
    LifeRhythmState, 
    LifePhase, 
    LifeRhythmPattern, 
    UserHistory, 
    EvolutionData,
    MomentumState
} from '../types';

export class LifeRhythmEngine {

    static initialize(): LifeRhythmState {
        return {
            currentPhase: 'MAINTENANCE', // Default
            phaseConfidence: 0,
            activePatterns: [],
            weekdayAdherence: 0,
            weekendAdherence: 0,
            lastUpdateDate: new Date().toISOString()
        };
    }

    /**
     * Core Analysis: Determine Phase and Patterns based on 90-day history
     */
    static analyzeRhythm(
        history: UserHistory,
        evolution: EvolutionData,
        momentum: MomentumState
    ): LifeRhythmState {
        
        const now = new Date();
        const ninetyDaysAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        
        // Filter relevant logs
        const logs = history.practiceLog.filter(l => new Date(l.date) >= ninetyDaysAgo);
        
        // 1. Weekly Rhythm Analysis (Weekday vs Weekend)
        const { weekdayRate, weekendRate } = this.calculateWeeklyRates(logs);
        const patterns: LifeRhythmPattern[] = [];

        // Detect Weekend Drop
        if (weekendRate < weekdayRate - 0.2) { // 20% lower on weekends
            patterns.push({
                patternType: 'WEEKEND_DROP',
                patternStrength: Math.min(100, Math.round((weekdayRate - weekendRate) * 100)),
                confidenceScore: 80 + (logs.length > 20 ? 10 : 0),
                detectedAt: now.toISOString()
            });
        } else {
            patterns.push({
                patternType: 'STABLE_RHYTHM',
                patternStrength: 100,
                confidenceScore: 70,
                detectedAt: now.toISOString()
            });
        }

        // 2. Phase Classification
        // EXPANSION: High consistency (>80%) + Stable/Improving Energy
        // MAINTENANCE: Moderate consistency (50-80%) OR Stable Energy
        // RECOVERY: Low consistency (<50%) OR Low Energy trend
        // TRANSITION: Momentum state is 'recovery' or 'at-risk'
        
        let currentPhase: LifePhase = 'MAINTENANCE';
        let phaseConfidence = 50;

        const recentConsistency = momentum.recentAdherenceRates.length > 0 
            ? momentum.recentAdherenceRates.slice(0, 7).reduce((a, b) => a + b, 0) / 7 
            : 0.5;

        // Check Metrics Trend
        const energyTrend = evolution.trajectory.energy;
        const stressTrend = evolution.trajectory.stress; // 'improving' means lower stress

        if (recentConsistency > 0.8 && energyTrend !== 'declining') {
            currentPhase = 'EXPANSION';
            phaseConfidence = 85;
        } else if (recentConsistency < 0.4 || energyTrend === 'declining' || stressTrend === 'declining') {
            // Note: Trajectory 'declining' for stress means stress is increasing (bad)
            currentPhase = 'RECOVERY';
            phaseConfidence = 80;
        } else if (momentum.status === 'recovery' || momentum.status === 'at-risk') {
            currentPhase = 'TRANSITION';
            phaseConfidence = 70;
        } else {
            currentPhase = 'MAINTENANCE';
            phaseConfidence = 60;
        }

        return {
            currentPhase,
            phaseConfidence,
            activePatterns: patterns,
            weekdayAdherence: weekdayRate,
            weekendAdherence: weekendRate,
            lastUpdateDate: now.toISOString()
        };
    }

    /**
     * Helper: Calculate adherence rates for weekdays vs weekends
     */
    private static calculateWeeklyRates(logs: any[]) {
        let weekdayCount = 0;
        let weekdayCompletes = 0;
        let weekendCount = 0;
        let weekendCompletes = 0;

        // Group logs by day to estimate adherence opportunities
        // Simplification: We assume 1 opportunity per day per active habit
        // Better: Count unique dates logged vs date range
        // For deterministic simplicity, we look at logs. Completion logs count as 1.
        // We need denominator. Let's use simple completed logs distribution for now.
        // Or better: Iterate past 30 days.
        
        const now = new Date();
        for (let i = 0; i < 30; i++) {
            const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
            const dateStr = d.toISOString().split('T')[0];
            const isWeekend = d.getDay() === 0 || d.getDay() === 6;
            
            const logsOnDate = logs.filter((l: any) => l.date.startsWith(dateStr));
            const hasActivity = logsOnDate.length > 0;
            
            // Heuristic: If they logged anything, we consider it a tracked day.
            // If they completed something, it's adherence.
            // This is imperfect but deterministic without full "schedule" memory.
            
            // To get Rate, we need (Completed / Expected).
            // Let's use momentum.recentAdherenceRates if available? 
            // No, let's build from logs relative to activity days.
            
            if (isWeekend) {
                weekendCount++;
                if (logsOnDate.some((l: any) => l.status === 'completed')) weekendCompletes++;
            } else {
                weekdayCount++;
                if (logsOnDate.some((l: any) => l.status === 'completed')) weekdayCompletes++;
            }
        }

        return {
            weekdayRate: weekdayCount > 0 ? weekdayCompletes / weekdayCount : 0,
            weekendRate: weekendCount > 0 ? weekendCompletes / weekendCount : 0
        };
    }

    /**
     * Get Guidance Adjustment Parameters
     */
    static getAdaptiveParameters(state: LifeRhythmState): { 
        driftTolerance: number; // 1.0 = normal, 1.5 = more tolerant
        guidanceIntensity: number; // 1.0 = normal, 0.7 = reduced
        allowNewHabits: boolean;
    } {
        switch (state.currentPhase) {
            case 'EXPANSION':
                return { driftTolerance: 1.0, guidanceIntensity: 1.2, allowNewHabits: true };
            case 'MAINTENANCE':
                return { driftTolerance: 1.0, guidanceIntensity: 1.0, allowNewHabits: false };
            case 'TRANSITION':
                return { driftTolerance: 1.5, guidanceIntensity: 0.8, allowNewHabits: false };
            case 'RECOVERY':
                return { driftTolerance: 2.0, guidanceIntensity: 0.6, allowNewHabits: false };
            default:
                return { driftTolerance: 1.0, guidanceIntensity: 1.0, allowNewHabits: false };
        }
    }
}
