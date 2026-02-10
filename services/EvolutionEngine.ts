
import { DailyMetric, PracticeLogEntry, Trajectory, EvolutionState } from '../types';

export class EvolutionEngine {
    
    /**
     * Phase 2: Trajectory Calculation
     * Computes trend scores based on rolling averages (Current 7 days vs Previous 7 days)
     */
    static calculateTrajectory(metrics: DailyMetric[], practiceLog: PracticeLogEntry[]): Trajectory {
        const today = new Date();
        const sevenDaysAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        const fourteenDaysAgo = new Date(today.getTime() - 14 * 24 * 60 * 60 * 1000);

        // Helper to filter metrics by date range
        const getMetricsInRange = (start: Date, end: Date) => {
            return metrics.filter(m => {
                const d = new Date(m.date);
                return d >= start && d < end;
            });
        };

        const currentPeriodMetrics = getMetricsInRange(sevenDaysAgo, today);
        const previousPeriodMetrics = getMetricsInRange(fourteenDaysAgo, sevenDaysAgo);

        // If insufficient data, return stable
        if (currentPeriodMetrics.length < 3) {
            return { sleep: 'stable', energy: 'stable', stress: 'stable', focus: 'stable', consistency: 'stable' };
        }

        // Calculate Averages
        const avg = (arr: any[], key: keyof DailyMetric) => arr.reduce((acc, cur) => acc + (cur[key] || 3), 0) / (arr.length || 1);

        const currentSleep = avg(currentPeriodMetrics, 'sleepQuality');
        const prevSleep = previousPeriodMetrics.length ? avg(previousPeriodMetrics, 'sleepQuality') : currentSleep;

        const currentEnergy = avg(currentPeriodMetrics, 'energyLevel');
        const prevEnergy = previousPeriodMetrics.length ? avg(previousPeriodMetrics, 'energyLevel') : currentEnergy;

        const currentStress = avg(currentPeriodMetrics, 'stressLevel');
        const prevStress = previousPeriodMetrics.length ? avg(previousPeriodMetrics, 'stressLevel') : currentStress;

        const currentFocus = avg(currentPeriodMetrics, 'focusLevel');
        const prevFocus = previousPeriodMetrics.length ? avg(previousPeriodMetrics, 'focusLevel') : currentFocus;

        // Consistency (Completion Rate)
        const getConsistency = (start: Date, end: Date) => {
            const logs = practiceLog.filter(l => {
                const d = new Date(l.date);
                return d >= start && d < end;
            });
            const completed = logs.filter(l => l.status === 'completed').length;
            const total = logs.length;
            return total > 0 ? completed / total : 0;
        };

        const currentConsistency = getConsistency(sevenDaysAgo, today);
        const prevConsistency = getConsistency(fourteenDaysAgo, sevenDaysAgo);

        // Classify Trends (Threshold: 0.5 change on 5-point scale, 10% for consistency)
        const classify = (curr: number, prev: number, invert: boolean = false) => {
            const diff = curr - prev;
            
            if (invert) {
                // For stress: curr < prev is improving
                if (diff < -0.5) return 'improving';
                if (diff > 0.5) return 'declining';
                return 'stable';
            } else {
                if (diff > 0.5) return 'improving';
                if (diff < -0.5) return 'declining';
                return 'stable';
            }
        };

        // Consistency classifier (10% threshold)
        const classifyConsistency = (curr: number, prev: number) => {
            const diff = curr - prev;
            if (diff > 0.1) return 'improving';
            if (diff < -0.1) return 'declining';
            return 'stable';
        };

        return {
            sleep: classify(currentSleep, prevSleep),
            energy: classify(currentEnergy, prevEnergy),
            stress: classify(currentStress, prevStress, true), // Invert logic for stress
            focus: classify(currentFocus, prevFocus),
            consistency: classifyConsistency(currentConsistency, prevConsistency)
        };
    }

    /**
     * Phase 3: User State Classification
     */
    static determineState(trajectory: Trajectory, previousState: EvolutionState): EvolutionState {
        const { sleep, energy, stress, focus, consistency } = trajectory;
        
        // Count trends
        const improvingCount = [sleep, energy, stress, focus].filter(t => t === 'improving').length;
        const decliningCount = [sleep, energy, stress, focus].filter(t => t === 'declining').length;

        // MOMENTUM: Improving metrics + High/Improving adherence
        if (improvingCount >= 2 && (consistency === 'improving' || consistency === 'stable')) {
            return 'momentum';
        }

        // PROGRESSING: Some improvement, stable consistency
        if (improvingCount >= 1 && decliningCount === 0 && consistency !== 'declining') {
            return 'progressing';
        }

        // STRUGGLING: Declining metrics OR Dropping consistency
        if (decliningCount >= 2 || consistency === 'declining') {
            return 'struggling';
        }

        // PLATEAU: Flat metrics, consistency stagnant or declining slightly
        if (improvingCount === 0 && decliningCount === 0) {
            return 'plateau';
        }

        // Default to calibration if not enough signal or mixed
        return previousState === 'calibrating' ? 'calibrating' : 'plateau';
    }

    /**
     * Phase 5: Transition Logic (Threshold Check)
     * Only allows state change if minimal time passed or strong signal
     */
    static getNextState(
        currentMetrics: DailyMetric[], 
        practiceLog: PracticeLogEntry[], 
        lastState: EvolutionState, 
        lastStateDate: string
    ): { state: EvolutionState, trajectory: Trajectory } {
        
        // If < 3 days of data, remain Calibrating
        if (currentMetrics.length < 3) {
            return { 
                state: 'calibrating', 
                trajectory: { sleep: 'stable', energy: 'stable', stress: 'stable', focus: 'stable', consistency: 'stable' } 
            };
        }

        const trajectory = this.calculateTrajectory(currentMetrics, practiceLog);
        const suggestedState = this.determineState(trajectory, lastState);

        // Hysteresis / Stability Check (e.g. 3 days minimum in a state unless 'struggling' which triggers fast)
        const daysInState = (new Date().getTime() - new Date(lastStateDate).getTime()) / (1000 * 60 * 60 * 24);
        
        // Allow immediate transition to struggling for safety/support
        if (suggestedState === 'struggling') {
            return { state: 'struggling', trajectory };
        }

        // Require 3 days for other transitions
        if (daysInState < 3 && suggestedState !== lastState) {
            return { state: lastState, trajectory };
        }

        return { state: suggestedState, trajectory };
    }
}
