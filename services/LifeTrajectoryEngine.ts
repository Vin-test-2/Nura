
import { 
    TrajectoryOptimizationState, 
    BehavioralTrajectory, 
    OutcomeProjection, 
    StrategicRoadmap, 
    LifeOptimizationScore,
    PlanningHorizon,
    TrendDirection,
    EvolutionData,
    MomentumState,
    UserLifeState,
    LifeRhythmState,
    UserHistory,
    ProtocolStats,
    DailyMetric
} from '../types';
import { PRACTICES } from '../data/knowledgeBase';

export class LifeTrajectoryEngine {

    static initialize(): TrajectoryOptimizationState {
        return {
            trajectory: {
                sleepTrend: 'STABLE',
                stressTrend: 'STABLE',
                energyTrend: 'STABLE',
                adherenceTrend: 'STABLE',
                stabilityIndex: 50,
                lastComputed: new Date().toISOString()
            },
            projections: [],
            roadmap: {
                habitsToIntroduce: [],
                habitsToStabilize: [],
                habitsToPause: [],
                habitsToReduce: []
            },
            planningHorizon: 'WEEKLY_PLANNING',
            optimizationScore: {
                totalScore: 50,
                stabilityFactor: 0.5,
                adherenceFactor: 0.5,
                recoveryBalance: 0.5,
                capacityAlignment: 0.5,
                behavioralResilience: 0.5
            },
            preventiveMode: false,
            lastUpdated: new Date().toISOString()
        };
    }

    /**
     * MAIN PIPELINE: Update Trajectory & Strategy
     * Runs periodically (or on load) to adjust long-term strategy.
     */
    static updateState(
        currentState: TrajectoryOptimizationState,
        history: UserHistory,
        evolution: EvolutionData,
        momentum: MomentumState,
        lifeModel: UserLifeState,
        lifeRhythm: LifeRhythmState,
        activeProtocols: string[]
    ): TrajectoryOptimizationState {
        
        // 1. Analyze Behavioral Trajectory (Trends)
        const trajectory = this.analyzeTrajectory(history, evolution, momentum);

        // 2. Project Outcomes (30/90/180 days)
        const projections = this.projectOutcomes(trajectory, lifeModel, momentum);

        // 3. Determine Planning Horizon
        const planningHorizon = this.determineHorizon(trajectory.stabilityIndex, lifeModel.capacityScore);

        // 4. Generate Strategic Roadmap (Push/Pull habits)
        const roadmap = this.generateRoadmap(
            trajectory, 
            lifeModel, 
            lifeRhythm, 
            activeProtocols, 
            planningHorizon
        );

        // 5. Detect Instability & Calculate Score
        const preventiveMode = this.detectInstability(projections);
        const optimizationScore = this.calculateOptimizationScore(trajectory, lifeModel, momentum);

        return {
            trajectory,
            projections,
            roadmap,
            planningHorizon,
            optimizationScore,
            preventiveMode,
            lastUpdated: new Date().toISOString()
        };
    }

    // --- Core Logic ---

    private static analyzeTrajectory(
        history: UserHistory, 
        evolution: EvolutionData, 
        momentum: MomentumState
    ): BehavioralTrajectory {
        // Simple linear trend mapping from evolution trajectory (which is 'improving'|'stable'|'declining')
        const mapTrend = (t: string): TrendDirection => {
            if (t === 'improving') return 'SLOW_IMPROVEMENT';
            if (t === 'declining') return 'SLOW_DECLINE';
            return 'STABLE';
        };

        // Adherence Trend: Based on Momentum status
        let adherenceTrend: TrendDirection = 'STABLE';
        if (momentum.status === 'rising') adherenceTrend = 'RAPID_IMPROVEMENT';
        if (momentum.status === 'slowing') adherenceTrend = 'SLOW_DECLINE';
        if (momentum.status === 'at-risk') adherenceTrend = 'RAPID_DECLINE';

        // Stability Index (0-100)
        // High Adherence + Low Stress Variance = High Stability
        // Momentum Score (0-100) is a good proxy for consistency.
        // We penalized stability if stress is high or energy is low.
        let stabilityIndex = momentum.score;
        
        // Penalties for volatility (using recent metrics)
        const recentMetrics = evolution.metricsLog.slice(-7);
        if (recentMetrics.length > 0) {
            // Calculate variance of stress
            const stressLevels = recentMetrics.map(m => m.stressLevel);
            const stressVar = this.calculateVariance(stressLevels);
            
            // High variance penalizes stability
            stabilityIndex -= (stressVar * 10);
        }

        return {
            sleepTrend: mapTrend(evolution.trajectory.sleep),
            stressTrend: mapTrend(evolution.trajectory.stress),
            energyTrend: mapTrend(evolution.trajectory.energy),
            adherenceTrend,
            stabilityIndex: Math.max(0, Math.min(100, Math.round(stabilityIndex))),
            lastComputed: new Date().toISOString()
        };
    }

    private static projectOutcomes(
        trajectory: BehavioralTrajectory,
        lifeModel: UserLifeState,
        momentum: MomentumState
    ): OutcomeProjection[] {
        const horizons = [30, 90, 180];
        
        return horizons.map(days => {
            // Base Probability from Momentum
            let adherenceProb = momentum.score;
            let burnoutProb = 0;

            // Adjust based on Trajectory & Life Model
            if (trajectory.adherenceTrend.includes('IMPROVEMENT')) adherenceProb += 10;
            if (trajectory.adherenceTrend.includes('DECLINE')) adherenceProb -= 15;

            // Capacity Constraints
            if (lifeModel.capacityScore < 40) {
                adherenceProb -= (days * 0.1); // Decay over time if capacity low
                burnoutProb += 40;
            }

            // Burnout risk increases with stress trend
            if (trajectory.stressTrend === 'RAPID_DECLINE' || trajectory.stressTrend === 'SLOW_DECLINE') {
                // Note: 'declining' stress trend usually means stress is improving (lowering).
                // Let's assume standard meaning: Trend UP means Better. 
                // Wait, EvolutionEngine says 'improving' for stress means LOWER stress. 
                // So 'declining' means HIGHER stress.
                burnoutProb += 30;
            }

            // Regression Risk classification
            let regressionRisk: OutcomeProjection['regressionRisk'] = 'LOW';
            if (adherenceProb < 50) regressionRisk = 'MODERATE';
            if (adherenceProb < 30 || burnoutProb > 50) regressionRisk = 'HIGH';

            return {
                horizonDays: days,
                adherenceProbability: Math.max(0, Math.min(100, adherenceProb)),
                regressionRisk,
                stabilizationProbability: Math.max(0, Math.min(100, trajectory.stabilityIndex + (days > 30 ? 10 : 0))),
                burnoutProbability: Math.max(0, Math.min(100, burnoutProb)),
                performanceImprovementLikelihood: Math.max(0, Math.min(100, (adherenceProb * 0.6) + (lifeModel.capacityScore * 0.4)))
            };
        });
    }

    private static determineHorizon(stabilityIndex: number, capacityScore: number): PlanningHorizon {
        if (stabilityIndex < 40 || capacityScore < 40) return 'DAILY_STABILIZATION';
        if (stabilityIndex > 75 && capacityScore > 70) return 'LONG_TERM_OPTIMIZATION';
        return 'WEEKLY_PLANNING';
    }

    private static generateRoadmap(
        trajectory: BehavioralTrajectory,
        lifeModel: UserLifeState,
        lifeRhythm: LifeRhythmState,
        activeProtocols: string[],
        horizon: PlanningHorizon
    ): StrategicRoadmap {
        const roadmap: StrategicRoadmap = {
            habitsToIntroduce: [],
            habitsToStabilize: [],
            habitsToPause: [],
            habitsToReduce: []
        };

        // 1. Identify "Pause" Candidates
        // If High Stress/Low Capacity, pause Hard protocols
        if (lifeModel.currentPriority === 'RECOVERY_STABILIZATION' || lifeModel.capacityScore < 30) {
            activeProtocols.forEach(pid => {
                const practice = PRACTICES[pid];
                if (practice && practice.difficulty === 'Hard' && practice.category !== 'Recovery') {
                    roadmap.habitsToPause.push(pid);
                }
            });
        }

        // 2. Identify "Stabilize" Candidates
        // If Adherence Trend is declining, focus on core habits
        if (trajectory.adherenceTrend.includes('DECLINE') || horizon === 'DAILY_STABILIZATION') {
            activeProtocols.forEach(pid => {
                const practice = PRACTICES[pid];
                // Stabilize Easy/Medium habits that are currently active
                if (practice && practice.difficulty !== 'Hard' && !roadmap.habitsToPause.includes(pid)) {
                    roadmap.habitsToStabilize.push(pid);
                }
            });
        }

        // 3. Identify "Introduce" Candidates
        // Only if Horizon is Long Term OR Expansion Phase
        if ((horizon === 'LONG_TERM_OPTIMIZATION' || lifeRhythm.currentPhase === 'EXPANSION') && lifeModel.capacityScore > 60) {
            // Find a habit not in activeProtocols
            // Heuristic: Suggest next logic level. E.g. If Sleep good -> Suggest Energy.
            // Simplified: Pick 1 from a category not heavily used?
            // For deterministic demo, we suggest 'cold_exposure' or 'zone2_cardio' if missing
            const candidates = ['cold_exposure', 'zone2_cardio', 'fasted_walk'];
            const next = candidates.find(c => !activeProtocols.includes(c));
            if (next) roadmap.habitsToIntroduce.push(next);
        }

        return roadmap;
    }

    private static detectInstability(projections: OutcomeProjection[]): boolean {
        // If 30-day burnout risk > 50% OR regression risk is HIGH
        const p30 = projections.find(p => p.horizonDays === 30);
        if (p30 && (p30.burnoutProbability > 50 || p30.regressionRisk === 'HIGH')) {
            return true;
        }
        return false;
    }

    private static calculateOptimizationScore(
        trajectory: BehavioralTrajectory,
        lifeModel: UserLifeState,
        momentum: MomentumState
    ): LifeOptimizationScore {
        const adherenceFactor = momentum.score / 100;
        const stabilityFactor = trajectory.stabilityIndex / 100;
        const capacityAlignment = lifeModel.capacityScore / 100;
        // Recovery balance: 1 if Optimized, 0.5 Stable, 0 Deficit
        const recoveryMap: Record<string, number> = { 'OPTIMIZED': 1, 'STABLE': 0.8, 'STRAINED': 0.4, 'DEFICIT': 0.1 };
        const recoveryBalance = recoveryMap[lifeModel.recoveryState] || 0.5;
        const behavioralResilience = (adherenceFactor + stabilityFactor) / 2;

        const totalScore = Math.round(((adherenceFactor + stabilityFactor + capacityAlignment + recoveryBalance + behavioralResilience) / 5) * 100);

        return {
            totalScore,
            stabilityFactor,
            adherenceFactor,
            recoveryBalance,
            capacityAlignment,
            behavioralResilience
        };
    }

    private static calculateVariance(arr: number[]): number {
        if (arr.length === 0) return 0;
        const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
        const squareDiffs = arr.map(v => Math.pow(v - mean, 2));
        const avgSquareDiff = squareDiffs.reduce((a, b) => a + b, 0) / squareDiffs.length;
        return avgSquareDiff; // Variance
    }
}
