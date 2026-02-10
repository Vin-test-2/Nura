
import { 
    SyntheticUserProfile, 
    SimulationResult, 
    SimulationDayLog, 
    UserHistory, 
    ProtocolStats, 
    EvolutionData, 
    MomentumState, 
    UserDriftState, 
    UserCognitiveState, 
    LifeRhythmState, 
    UserStateGraph, 
    UserPredictionState, 
    DailyMetric,
    TrajectoryOptimizationState
} from '../types';

import { EvolutionEngine } from './EvolutionEngine';
import { BehavioralMomentumEngine } from './BehavioralMomentumEngine';
import { CognitiveLoadEngine } from './CognitiveLoadEngine';
import { HabitDriftEngine } from './HabitDriftEngine';
import { LifeRhythmEngine } from './LifeRhythmEngine';
import { PredictionEngine } from './PredictionEngine';
import { UserStateGraphEngine } from './UserStateGraphEngine';
import { GuidanceEngine } from './GuidanceEngine';
import { BehavioralSafetyEngine } from './BehavioralSafetyEngine';
import { CrossDomainLifeEngine } from './CrossDomainLifeEngine';
import { LifeTrajectoryEngine } from './LifeTrajectoryEngine';
import { PRACTICES } from '../data/knowledgeBase';

export class SimulationEngine {

    /**
     * Generate synthetic population of users
     */
    static generatePopulation(count: number): SyntheticUserProfile[] {
        const users: SyntheticUserProfile[] = [];
        const archetypes = ['HIGH_DISCIPLINE', 'MODERATE', 'IRREGULAR', 'BURNOUT_PRONE'] as const;

        for (let i = 0; i < count; i++) {
            const type = archetypes[i % archetypes.length]; // Even distribution
            let baseAdherence = 0.5;
            let stressVar = 0.5;
            let recovery = 0.5;

            switch(type) {
                case 'HIGH_DISCIPLINE':
                    baseAdherence = 0.85 + (Math.random() * 0.1);
                    stressVar = 0.2;
                    recovery = 0.9;
                    break;
                case 'MODERATE':
                    baseAdherence = 0.6 + (Math.random() * 0.2);
                    stressVar = 0.4;
                    recovery = 0.6;
                    break;
                case 'IRREGULAR':
                    baseAdherence = 0.4 + (Math.random() * 0.3);
                    stressVar = 0.6;
                    recovery = 0.4;
                    break;
                case 'BURNOUT_PRONE':
                    baseAdherence = 0.7; // Starts okay
                    stressVar = 0.9; // Highly volatile
                    recovery = 0.2; // Slow to come back
                    break;
            }

            users.push({
                id: `sim_user_${i}`,
                archetype: type,
                baseAdherence,
                stressVariability: stressVar,
                recoverySpeed: recovery
            });
        }
        return users;
    }

    /**
     * Run full simulation for a specific duration
     */
    static runStressTest(
        population: SyntheticUserProfile[], 
        days: number, 
        configOverrides: any = {} // Allow passing modified thresholds here later
    ): SimulationResult[] {
        
        return population.map(user => {
            return this.simulateUserTimeline(user, days);
        });
    }

    /**
     * Simulate a single user timeline
     */
    private static simulateUserTimeline(user: SyntheticUserProfile, days: number): SimulationResult {
        // 1. Initialize Virtual App State
        let history: UserHistory = { practiceLog: [] };
        let activeProtocols = ['sunlight_viewing', 'caffeine_delay', 'zone2_cardio']; // Default stack
        let stats: Record<string, ProtocolStats> = {};
        
        // Init Engines
        let evolution: EvolutionData = { currentState: 'calibrating', stateStartDate: new Date().toISOString(), metricsLog: [], trajectory: { sleep: 'stable', energy: 'stable', stress: 'stable', focus: 'stable', consistency: 'stable' } };
        let momentum = BehavioralMomentumEngine.initialize();
        let drift = HabitDriftEngine.initialize();
        let lifeRhythm = LifeRhythmEngine.initialize();
        let load = CognitiveLoadEngine.initialize();
        let prediction = PredictionEngine.initialize();
        let graph = UserStateGraphEngine.initialize();
        let safety = BehavioralSafetyEngine.initialize();
        let lifeModel = CrossDomainLifeEngine.initialize();
        let trajectoryOptimization = LifeTrajectoryEngine.initialize();

        const timeline: SimulationDayLog[] = [];
        let interventionCount = 0;
        let successfulRecoveries = 0;
        let lastInterventionDay = -10;

        // 2. Iterate Days
        for (let d = 0; d < days; d++) {
            const date = new Date();
            date.setDate(date.getDate() - (days - d)); // Virtual date
            const dateStr = date.toISOString().split('T')[0];

            // A. Simulate Daily Conditions (Stress, Energy)
            // Burnout users have random spikes
            const isStressSpike = Math.random() < (user.stressVariability * 0.3);
            const stressLevel = isStressSpike ? 5 : (Math.random() > 0.7 ? 3 : 2);
            const energyLevel = isStressSpike ? 2 : 4;

            const dailyMetric: DailyMetric = {
                date: dateStr,
                sleepQuality: 3,
                energyLevel,
                stressLevel,
                focusLevel: 3,
                mood: 3,
                frictionBlocks: []
            };

            // B. Simulate Engine Updates (Pre-Guidance)
            // 1. Evolution
            const evoResult = EvolutionEngine.getNextState([...evolution.metricsLog, dailyMetric], history.practiceLog, evolution.currentState, evolution.stateStartDate);
            evolution = { ...evolution, currentState: evoResult.state, trajectory: evoResult.trajectory, metricsLog: [...evolution.metricsLog, dailyMetric] };
            
            // 2. Graph
            graph = UserStateGraphEngine.updateFromMetrics(graph, dailyMetric);

            // 3. Momentum (Check drift)
            // Calculate pseudo-completion rate for previous day
            const yestStr = new Date(date.getTime() - 86400000).toISOString().split('T')[0];
            const completedYest = history.practiceLog.filter(l => l.date.startsWith(yestStr) && l.status === 'completed').length;
            const rateYest = completedYest / activeProtocols.length;
            momentum = BehavioralMomentumEngine.checkDrift(momentum, rateYest);

            // 4. Drift Analysis
            drift = HabitDriftEngine.analyzeDrift(drift, history, activeProtocols);

            // 5. Rhythm
            lifeRhythm = LifeRhythmEngine.analyzeRhythm(history, evolution, momentum);

            // 6. Prediction
            const predResult = PredictionEngine.runPrediction(history, evolution, momentum, stats, 'morning');
            prediction = { latestPrediction: predResult, history: [...prediction.history, predResult] };

            // 7. Cognitive Load
            load = CognitiveLoadEngine.calculateLoad(history, activeProtocols, stats, dailyMetric);

            // 8. Life Model (Update before guidance)
            lifeModel = CrossDomainLifeEngine.calculateLifeState(evolution, momentum, safety, dailyMetric);

            // 9. Trajectory Optimization (Update before guidance)
            trajectoryOptimization = LifeTrajectoryEngine.updateState(
                trajectoryOptimization,
                history,
                evolution,
                momentum,
                lifeModel,
                lifeRhythm,
                activeProtocols
            );

            // C. Run Guidance Engine (The Critical Test)
            // This tells us what the system *wants* the user to do
            const { stack: guidanceStack } = GuidanceEngine.generateGuidanceStack({
                goal: 'energy',
                userName: 'Sim',
                profile: { goal: 'energy', baselineDifficultyLevel: 'intermediate', primaryChallenges: [], lifestyleConstraints: [], energyPattern: null, sleepPattern: null, stressLoad: null, activityLevel: null, recoveryCapacity: null, adherenceConfidence: null },
                timeOfDay: 'morning',
                history,
                activeProtocols,
                protocolStats: stats,
                evolutionState: evolution.currentState,
                todaysMetrics: dailyMetric,
                userStateGraph: graph,
                momentumState: momentum,
                predictionState: prediction,
                cognitiveLoadState: load,
                driftState: drift,
                lifeRhythmState: lifeRhythm,
                safetyState: safety,
                lifeModelState: lifeModel,
                trajectoryState: trajectoryOptimization
            });

            // Extract Intervention Type
            let interventionType = null;
            if (guidanceStack.primary) {
                interventionType = guidanceStack.primary.selectionReason?.triggerType || null;
            }

            // D. Simulate User Reaction (Adherence)
            // Did the system help?
            // If intervention is 'recovery' and user is stressed, adherence PROBABILITY goes up (system worked).
            // If intervention is 'challenge' and user is stressed, adherence PROBABILITY goes down (system failed).
            
            let adherenceProb = user.baseAdherence;
            
            // Context modifiers
            if (stressLevel >= 4) adherenceProb -= 0.3; // Stress kills habits
            
            // Engine Impact modifiers
            if (stressLevel >= 4 && interventionType === 'recovery') {
                adherenceProb += 0.2; // Effective intervention
            } else if (stressLevel >= 4 && load.loadLevel === 'HIGH' && !load.activeSuppression) {
                adherenceProb -= 0.2; // Overload failure
            }

            if (drift.drifts[activeProtocols[0]]?.driftLevel === 'SEVERE_DRIFT') {
                if (interventionType === 'recovery' || interventionType === 'friction') {
                    adherenceProb += (user.recoverySpeed * 0.3); // Nudge helps
                }
            }

            // Execute Behavior
            const performedAction = Math.random() < adherenceProb;
            const actionScore = performedAction ? 1 : 0;

            if (performedAction && guidanceStack.primary) {
                const log = { id: `log_${d}`, practiceId: guidanceStack.primary.practice.id, date: dateStr, status: 'completed' as const };
                history.practiceLog.push(log);
                
                // Update Post-Action Engines
                momentum = BehavioralMomentumEngine.updateStreak(momentum, guidanceStack.primary.practice.id, true);
                
                // Track Recovery Success
                if (lastInterventionDay === d - 1) {
                    successfulRecoveries++;
                }
            }

            if (interventionType && interventionType !== 'schedule') {
                interventionCount++;
                lastInterventionDay = d;
            }

            // Log Day
            timeline.push({
                day: d,
                stressLoad: stressLevel,
                adherence: actionScore,
                engineOutput: {
                    momentum: momentum.status,
                    drift: Object.values(drift.drifts).some(d => d.driftLevel !== 'STABLE') ? 'MODERATE_DRIFT' : 'STABLE', // Simplified
                    loadLevel: load.loadLevel,
                    lifePhase: lifeRhythm.currentPhase,
                    interventionType
                }
            });
        }

        // 3. Aggregate Metrics
        const pressureScore = interventionCount / days; // 0 to 1
        const driftCount = timeline.filter(t => t.engineOutput.drift !== 'STABLE').length;
        const recoveryRate = interventionCount > 0 ? successfulRecoveries / interventionCount : 0;

        return {
            user,
            timeline,
            metrics: {
                totalInterventions: interventionCount,
                interventionPressure: pressureScore,
                driftDetectionCount: driftCount,
                recoverySuccessRate: recoveryRate
            }
        };
    }
}
