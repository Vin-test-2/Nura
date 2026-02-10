
import { 
    UserPredictionState, 
    PredictionSnapshot, 
    FrictionRiskLevel, 
    EvolutionData, 
    MomentumState, 
    ProtocolStats, 
    DailyMetric,
    CircadianPhase,
    UserHistory
} from '../types';
import { InterventionTimingEngine } from './InterventionTimingEngine';

export class PredictionEngine {

    static initialize(): UserPredictionState {
        return {
            latestPrediction: {
                timestamp: new Date().toISOString(),
                frictionScore: 0,
                riskLevel: 'LOW',
                predictedFrictionWindow: null,
                predictedBehaviorDrop: false,
                contributingFactors: []
            },
            history: []
        };
    }

    /**
     * Core Predictive Model
     * Calculates the probability of behavioral friction occurring soon.
     */
    static runPrediction(
        history: UserHistory,
        evolution: EvolutionData,
        momentum: MomentumState,
        stats: Record<string, ProtocolStats>,
        currentPhase: CircadianPhase
    ): PredictionSnapshot {
        
        const factors: string[] = [];
        
        // 1. Calculate Component Scores (Normalized 0-1)
        
        // Miss Rate (35%) - Global skip rate from stats
        const allStats = Object.values(stats);
        let totalExposures = 0;
        let totalSkips = 0;
        allStats.forEach(s => {
            totalExposures += (s.completionsCount + s.skippedCount + s.ignoredCount);
            totalSkips += (s.skippedCount + s.ignoredCount);
        });
        const missRate = totalExposures > 0 ? totalSkips / totalExposures : 0;
        if (missRate > 0.4) factors.push('High historical skip rate');

        // Consistency Drop (25%) - From Momentum State
        // If momentum is 'slowing' or 'at-risk', consistency is dropping
        let consistencyDrop = 0;
        if (momentum.status === 'slowing') consistencyDrop = 0.5;
        if (momentum.status === 'at-risk') consistencyDrop = 1.0;
        if (consistencyDrop > 0) factors.push('Momentum slowing down');

        // Energy Decline Trend (15%) - From Evolution Trajectory
        let energyDecline = 0;
        if (evolution.trajectory.energy === 'declining') energyDecline = 1.0;
        if (evolution.trajectory.sleep === 'declining') energyDecline = Math.max(energyDecline, 0.8); // Sleep decline predicts energy decline
        if (energyDecline > 0) factors.push('Declining energy trend');

        // Recent Inactivity (15%) - Time since last completed log
        const lastLog = history.practiceLog
            .filter(l => l.status === 'completed')
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
        
        let inactivityScore = 0;
        if (lastLog) {
            const hoursSince = (new Date().getTime() - new Date(lastLog.date).getTime()) / (1000 * 60 * 60);
            if (hoursSince > 24) inactivityScore = 1.0;
            else if (hoursSince > 12) inactivityScore = 0.5;
        }
        if (inactivityScore > 0.5) factors.push('High recent inactivity');

        // Reflection Negative Weight (10%)
        // Check last 3 daily metrics for high stress or low mood
        const recentMetrics = evolution.metricsLog.slice(-3);
        let negativeWeight = 0;
        const avgStress = recentMetrics.reduce((sum, m) => sum + m.stressLevel, 0) / (recentMetrics.length || 1);
        const avgMood = recentMetrics.reduce((sum, m) => sum + m.mood, 0) / (recentMetrics.length || 1);
        
        if (avgStress >= 4) negativeWeight = 1.0;
        else if (avgMood <= 2) negativeWeight = 0.8;
        if (negativeWeight > 0.5) factors.push('Negative sentiment detected');

        // 2. Weighted Sum Formula
        const frictionScoreRaw = 
            (missRate * 0.35) +
            (consistencyDrop * 0.25) +
            (energyDecline * 0.15) +
            (inactivityScore * 0.15) +
            (negativeWeight * 0.10);
        
        const frictionScore = Math.min(100, Math.round(frictionScoreRaw * 100));

        // 3. Determine Risk Level
        let riskLevel: FrictionRiskLevel = 'LOW';
        if (frictionScore >= 65) riskLevel = 'HIGH';
        else if (frictionScore >= 35) riskLevel = 'MODERATE';

        // 4. Predict Time Window
        // Analyze historical skips to find "danger zones"
        const predictedWindow = this.analyzeHistoricalDropOffs(history, currentPhase);
        if (predictedWindow && riskLevel !== 'LOW') {
            factors.push(`Risk elevated for ${predictedWindow}`);
        }

        // 5. Predict Behavior Drop
        // If Risk is High OR Momentum is At-Risk
        const predictedDrop = riskLevel === 'HIGH' || momentum.status === 'at-risk';

        return {
            timestamp: new Date().toISOString(),
            frictionScore,
            riskLevel,
            predictedFrictionWindow: predictedWindow,
            predictedBehaviorDrop: predictedDrop,
            contributingFactors: factors
        };
    }

    /**
     * Analyze log history to find which time of day has the most skips/ignores.
     */
    private static analyzeHistoricalDropOffs(history: UserHistory, currentPhase: CircadianPhase): CircadianPhase | null {
        // Simplified bucket analysis
        const frictionCounts: Record<string, number> = { morning: 0, midday: 0, dip: 0, evening: 0 };
        
        history.practiceLog.forEach(log => {
            if (log.status === 'skipped') {
                // Heuristic: guess phase from log time if not stored explicitly
                // Ideally log would have phase, but we parse time
                const hour = new Date(log.date).getHours();
                let phase = 'morning';
                if (hour >= 11 && hour < 15) phase = 'midday';
                else if (hour >= 15 && hour < 18) phase = 'dip';
                else if (hour >= 18) phase = 'evening';
                
                frictionCounts[phase]++;
            }
        });

        // Find max
        let maxPhase = null;
        let maxCount = 0;
        
        Object.entries(frictionCounts).forEach(([phase, count]) => {
            if (count > maxCount) {
                maxCount = count;
                maxPhase = phase;
            }
        });

        // Only predict if significant pattern (>3 skips)
        if (maxCount > 3) {
            // Timing Logic: If we are approaching the problem window
            // e.g. It is 'midday' and problem is 'dip', return 'dip'.
            // If problem is 'morning' and it's 'evening', irrelevant for today.
            const phaseOrder = ['morning', 'midday', 'dip', 'evening'];
            const currentIndex = phaseOrder.indexOf(currentPhase);
            const problemIndex = phaseOrder.indexOf(maxPhase as string);

            // If problem is now or next phase
            if (problemIndex >= currentIndex && problemIndex <= currentIndex + 1) {
                return maxPhase as CircadianPhase;
            }
        }

        return null;
    }

    /**
     * Determine if a Preventive Trigger should fire.
     * Logic: Predicts "Timing Precision Layer" - triggers 30-60 mins before predicted friction.
     */
    static getPreventiveIntervention(prediction: PredictionSnapshot): string | null {
        if (prediction.riskLevel === 'LOW') return null;

        // If risk is high, we want Stabilizing or Recovery protocols
        if (prediction.riskLevel === 'HIGH') {
            // Suggest Micro-Intervention
            // Prioritize: Physiological Sigh (Stress), Cold Exposure (Energy), NSDR (Fatigue)
            // Logic handled in Guidance Engine weighting, here we just return signal type?
            // Actually, we can return a "Focus Area" string to guide selection
            if (prediction.contributingFactors.includes('Declining energy trend')) return 'energy_reset';
            if (prediction.contributingFactors.includes('Negative sentiment detected')) return 'stress_reset';
            return 'general_stabilize';
        }

        if (prediction.riskLevel === 'MODERATE') {
            return 'supportive_boost';
        }

        return null;
    }
}
