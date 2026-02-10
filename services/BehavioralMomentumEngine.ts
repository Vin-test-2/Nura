
import { MomentumState, ProtocolStreak, PracticeLogEntry, DailyMetric, MomentumStatus } from '../types';
import { MOMENTUM_RULES } from '../data/momentumRules';

export class BehavioralMomentumEngine {

    static initialize(): MomentumState {
        return {
            status: 'stable',
            score: 50,
            streaks: {},
            recentAdherenceRates: [],
            lastUpdated: new Date().toISOString()
        };
    }

    /**
     * Update individual protocol streak based on completion.
     */
    static updateStreak(
        currentState: MomentumState,
        protocolId: string,
        isCompleted: boolean
    ): MomentumState {
        const today = new Date().toISOString().split('T')[0];
        const prevStreak = currentState.streaks[protocolId] || {
            protocolId,
            currentStreak: 0,
            longestStreak: 0,
            lastCompletedDate: null,
            lapseCount: 0
        };

        let newStreak = { ...prevStreak };

        if (isCompleted) {
            if (prevStreak.lastCompletedDate === today) {
                // Idempotent: already logged today
                return currentState; 
            }

            const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
            const twoDaysAgo = new Date(Date.now() - 172800000).toISOString().split('T')[0];

            if (prevStreak.lastCompletedDate === yesterday) {
                // Consecutive day
                newStreak.currentStreak += 1;
            } else if (prevStreak.lastCompletedDate === twoDaysAgo) {
                // Missed 1 day: Pause logic (streak preserved but not incremented, or incremented?)
                // Config says "Missing 1 scheduled occurrence -> streak pause".
                // Interpret: If I resume today, I keep the streak but don't get +1? Or I just keep it alive?
                // Standard gamification: Resume keeps it alive. Let's just increment to reward return.
                // The 'pause' effectively happened yesterday. Today is resumption.
                newStreak.currentStreak += 1; 
            } else {
                // Missed > 1 day: Reset
                newStreak.currentStreak = 1;
                newStreak.lapseCount += 1;
            }

            // Update Max
            if (newStreak.currentStreak > newStreak.longestStreak) {
                newStreak.longestStreak = newStreak.currentStreak;
            }
            newStreak.lastCompletedDate = today;

        } else {
            // Explicit skip logic could go here if needed, 
            // but usually streaks are calc'd on positive action.
        }

        const newState = {
            ...currentState,
            streaks: {
                ...currentState.streaks,
                [protocolId]: newStreak
            }
        };

        return this.recalculateMomentum(newState);
    }

    /**
     * Full Momentum Recalculation
     */
    static recalculateMomentum(state: MomentumState): MomentumState {
        // 1. Calculate Component Scores (0-100 normalized)
        
        // A. Streak Strength
        const activeStreaks = Object.values(state.streaks).map(s => s.currentStreak);
        const avgStreak = activeStreaks.length > 0 ? activeStreaks.reduce((a, b) => a + b, 0) / activeStreaks.length : 0;
        const streakScore = Math.min(100, (avgStreak / MOMENTUM_RULES.streak.stabilizationThreshold) * 100);

        // B. Completion Rate (Simplified proxy: consistency of recent days)
        // We assume adherence rate is fed externally or approx by streaks
        // For V1, let's use streak count vs lapse count as a proxy for consistency
        const totalLapses = Object.values(state.streaks).reduce((a, b) => a + b.lapseCount, 0);
        // Inverse lapse score
        const consistencyScore = Math.max(0, 100 - (totalLapses * 5));

        // C. Adherence Velocity (Change in rate)
        // If we had history of daily rates, we'd compare avg(last 3) vs avg(last 14)
        // Placeholder: assume stable unless explicit drift
        const completionScore = 70; // Default baseline

        // D. Recovery (Bonus for resuming after lapse)
        // Check if any streak is 1 (just started/restarted) but longest > 5 (was good before)
        const recoveringItems = Object.values(state.streaks).filter(s => s.currentStreak === 1 && s.longestStreak > 5).length;
        const recoveryScore = Math.min(100, recoveringItems * 25);

        // E. Friction (Penalty)
        // Need external input for friction usually, defaulting 0 here
        const frictionScore = 0;

        // 2. Weighted Sum
        const rawScore = 
            (consistencyScore * MOMENTUM_RULES.weights.consistency) +
            (completionScore * MOMENTUM_RULES.weights.completionRate) +
            (streakScore * MOMENTUM_RULES.weights.streakStrength) +
            (recoveryScore * MOMENTUM_RULES.weights.recoverySpeed) -
            (frictionScore * MOMENTUM_RULES.weights.frictionPenalty);

        // Normalize
        const finalScore = Math.min(100, Math.max(0, rawScore));

        // 3. Determine Status
        let status: MomentumStatus = 'stable';
        if (recoveringItems > 0 && finalScore < 60) status = 'recovery';
        else if (finalScore >= MOMENTUM_RULES.thresholds.rising) status = 'rising';
        else if (finalScore >= MOMENTUM_RULES.thresholds.stable) status = 'stable';
        else if (finalScore >= MOMENTUM_RULES.thresholds.slowing) status = 'slowing';
        else status = 'at-risk';

        return {
            ...state,
            score: Math.round(finalScore),
            status,
            lastUpdated: new Date().toISOString()
        };
    }

    /**
     * Check for Drift
     * Called periodically (e.g. daily check-in)
     */
    static checkDrift(state: MomentumState, dailyCompletionRate: number): MomentumState {
        // Add new rate
        const newRates = [dailyCompletionRate, ...state.recentAdherenceRates].slice(0, 14); // Keep 14 days
        
        // Calculate Short Term (3 days) vs Long Term (14 days)
        const shortTerm = newRates.slice(0, 3);
        const avgShort = shortTerm.length ? shortTerm.reduce((a, b) => a + b, 0) / shortTerm.length : 0;
        const avgLong = newRates.length ? newRates.reduce((a, b) => a + b, 0) / newRates.length : 0;

        let status = state.status;
        
        // If drop is significant (>20%)
        if (avgLong > 0 && (avgLong - avgShort) / avgLong > MOMENTUM_RULES.drift.significantDrop) {
            status = 'at-risk';
        }

        return {
            ...state,
            recentAdherenceRates: newRates,
            status,
            lastUpdated: new Date().toISOString()
        };
    }
}
