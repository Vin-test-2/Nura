
import { 
    DiagnosticProfile, UserHistory, ProtocolStats, EvolutionState, DailyMetric, UserStateGraph, 
    MomentumState, NarrativeOutput, UserPredictionState, UserCognitiveState, UserDriftState, 
    LifeRhythmState, BehavioralSafetyState, GuidanceInput, GuidanceSelectionReason, GuidanceItem, 
    GuidanceStack, GuidanceRule, Practice, LearningSpotlight, ReflectionPrompt, UserLifeState, TrajectoryOptimizationState 
} from '../types';
import { RULES, PRACTICES, LEARNING_SPOTLIGHTS, REFLECTION_PROMPTS } from '../data/knowledgeBase';
import { UserStateGraphEngine } from './UserStateGraphEngine';
import { InterventionTimingEngine } from './InterventionTimingEngine';
import { GuidanceNarrativeEngine } from './GuidanceNarrativeEngine';
import { PredictionEngine } from './PredictionEngine';
import { CognitiveLoadEngine } from './CognitiveLoadEngine';
import { HabitDriftEngine } from './HabitDriftEngine';
import { LifeRhythmEngine } from './LifeRhythmEngine';
import { BehavioralSafetyEngine } from './BehavioralSafetyEngine';
import { CrossDomainLifeEngine } from './CrossDomainLifeEngine';

// Configuration from rules.json (virtual)
const WEIGHTS = {
    GOAL_MATCH: 30,
    TIME_RELEVANCE: 20,
    SIGNAL_MATCH: 25,
    RECOVERY_BONUS: 15,
    RECENT_PENALTY: 40,
    OVERLOAD_PENALTY: 25,
    RESURFACE_BOOST: 15,
    MANUAL_OVERRIDE: 500,
    PREVENTIVE_BOOST: 35,
    TRAJECTORY_BOOST: 45, // New weight for strategic roadmap
    TRAJECTORY_PENALTY: 500 // Block paused items
};

export class GuidanceEngine {
    
    // 1. Convert DiagnosticProfile into actionable tags
    static deriveTags(profile: DiagnosticProfile): string[] {
        const tags: string[] = [];
        if (profile.sleepPattern === 'falling_asleep') tags.push('sleep_onset_issue');
        if (profile.sleepPattern === 'waking_up') tags.push('sleep_maintenance_issue');
        if (profile.sleepPattern === 'feeling_tired') tags.push('sleep_debt');
        if (profile.energyPattern === 'morning') tags.push('energy_morning_slump');
        if (profile.energyPattern === 'afternoon') tags.push('energy_afternoon_slump');
        if (profile.stressLoad === 'high') tags.push('stress_high');
        if (profile.primaryChallenges.some(c => c.includes('Racing Thoughts'))) tags.push('anxiety_loops');
        if (profile.activityLevel === 'sedentary') tags.push('activity_sedentary');
        if (profile.activityLevel === 'active') tags.push('activity_active');
        if (profile.recoveryCapacity === 'high') tags.push('recovery_high');
        return tags;
    }

    /**
     * ADAPTIVE BEHAVIORAL WEIGHTING LAYER
     */
    static calculateWeight(
        rule: GuidanceRule, 
        input: GuidanceInput, 
        practice: Practice, 
        userTags: string[],
        graphBias: Record<string, number>,
        preventiveSignal: string | null 
    ): { weight: number, modifiers: string[], explanation: string, matchedSignals: string[], triggerType: 'schedule' | 'friction' | 'recovery' | 'preventive' } {
        
        let weight = rule.basePriority;
        const modifiers: string[] = [];
        let explanations: string[] = [];
        const matchedSignals: string[] = [];
        let triggerType: 'schedule' | 'friction' | 'recovery' | 'preventive' = 'schedule';

        // --- 1. BASE RELEVANCE (Goal) ---
        if (input.goal && rule.allowedGoals.includes(input.goal)) {
            weight += WEIGHTS.GOAL_MATCH;
            modifiers.push("Goal Match");
        } else if (!input.activeProtocols.includes(rule.practiceId)) {
            weight -= 50; 
        }

        // --- 2. TIME CONTEXT ---
        if (rule.timeContext.includes(input.timeOfDay) || rule.timeContext.includes('any')) {
            weight += WEIGHTS.TIME_RELEVANCE;
            modifiers.push("Time Relevance");
        } else {
            weight -= 50; 
        }

        // --- 3. SIGNAL ALIGNMENT (Daily Check-in & Profile) ---
        const profileMatches = rule.bonusTags.filter(t => userTags.includes(t));
        if (profileMatches.length > 0) {
            weight += WEIGHTS.SIGNAL_MATCH;
            modifiers.push("Profile Signal");
            matchedSignals.push(...profileMatches);
            explanations.push(`Tailored for your ${profileMatches[0].replace(/_/g, ' ')} pattern.`);
        }

        if (input.todaysMetrics) {
            const m = input.todaysMetrics;
            if (m.stressLevel >= 4) { 
                matchedSignals.push("High Stress");
                if (practice.difficulty === 'Hard') {
                    weight -= 40;
                    modifiers.push("Stress Safety Valve"); 
                } else if (practice.category === 'Mental' || practice.category === 'Recovery') {
                    weight += WEIGHTS.SIGNAL_MATCH;
                    modifiers.push("Stress Relief");
                    explanations.push("Prioritized to help manage high stress levels.");
                    triggerType = 'recovery';
                }
            }
            if (m.sleepQuality <= 2) { 
                matchedSignals.push("Poor Sleep");
                if (practice.difficulty === 'Hard') {
                    weight -= 30;
                    modifiers.push("Fatigue Management");
                }
                if (practice.category === 'Sleep') {
                    weight += WEIGHTS.SIGNAL_MATCH;
                    modifiers.push("Sleep Repair");
                    explanations.push("Recommended to improve tonight's rest.");
                    triggerType = 'recovery';
                }
            }
            if (m.frictionBlocks && m.frictionBlocks.includes(input.timeOfDay.charAt(0).toUpperCase() + input.timeOfDay.slice(1))) {
                matchedSignals.push("Time Block Friction");
                if (practice.difficulty === 'Easy') {
                    weight += 20;
                    modifiers.push("Friction Ease");
                    explanations.push("Simpler routine suggested for this challenging time.");
                    triggerType = 'friction';
                } else {
                    weight -= 15;
                }
            }
        }

        // --- 4. BEHAVIORAL ADAPTATION ---
        const stats = input.protocolStats[rule.practiceId] || { completionsCount: 0, skippedCount: 0, ignoredCount: 0, lastCompletedDate: null, lastShownDate: null };
        const today = new Date().toISOString().split('T')[0];
        const lastCompleted = stats.lastCompletedDate ? stats.lastCompletedDate.split('T')[0] : null;

        const isManuallyActive = input.activeProtocols.includes(rule.practiceId);
        if (isManuallyActive) {
            weight += WEIGHTS.MANUAL_OVERRIDE;
            modifiers.push("My Plan");
            explanations.push("From your personal plan.");
        }

        if (lastCompleted === today) {
            weight -= WEIGHTS.RECENT_PENALTY;
            modifiers.push("Already Done");
        }

        if (input.activeProtocols.length > 6 && !isManuallyActive) {
            weight -= WEIGHTS.OVERLOAD_PENALTY;
            modifiers.push("Overload Protection");
        }

        // --- 5. LONG TERM GRAPH INFLUENCE ---
        if (graphBias[rule.practiceId]) {
            weight += graphBias[rule.practiceId];
            modifiers.push("Long Term Trend");
        }
        
        // --- 6. HABIT DRIFT ENGINE (Stabilization Layer) ---
        const drift = input.driftState.drifts[rule.practiceId];
        if (drift) {
            const isWeekend = new Date().getDay() === 0 || new Date().getDay() === 6;
            const hasWeekendDrop = input.lifeRhythmState.activePatterns.some(p => p.patternType === 'WEEKEND_DROP');
            
            let suppressDrift = false;
            if (isWeekend && hasWeekendDrop && drift.driftLevel !== 'SEVERE_DRIFT') {
                suppressDrift = true;
                modifiers.push("Weekend Pattern");
            }

            if (!suppressDrift) {
                const strategy = HabitDriftEngine.getStabilizationStrategy(drift);
                if (strategy.weightBoost > 0) {
                    weight += strategy.weightBoost;
                    modifiers.push("Habit Stabilization");
                    if (strategy.context) {
                        explanations.unshift(strategy.context); 
                    }
                }
            }
        }

        // --- 7. MOMENTUM & PREDICTION ENGINE ---
        const momentum = input.momentumState;
        
        if (preventiveSignal) {
            let isPreventiveMatch = false;
            if (preventiveSignal === 'energy_reset' && (practice.category === 'Recovery' || practice.category === 'Movement')) isPreventiveMatch = true;
            if (preventiveSignal === 'stress_reset' && (practice.category === 'Mental' || practice.category === 'Recovery')) isPreventiveMatch = true;
            if (preventiveSignal === 'general_stabilize' && practice.difficulty === 'Easy') isPreventiveMatch = true;
            if (preventiveSignal === 'supportive_boost' && (practice.category === 'Mental' || practice.category === 'Sleep')) isPreventiveMatch = true;

            if (isPreventiveMatch) {
                weight += WEIGHTS.PREVENTIVE_BOOST;
                modifiers.push("Preventive");
                triggerType = 'preventive';
                explanations.unshift("Surfaced early to help maintain your momentum.");
            }
        } 
        
        if (!preventiveSignal) {
            if (momentum.status === 'at-risk') {
                if (practice.difficulty === 'Easy') {
                    weight += 25;
                    modifiers.push("Momentum Rebuild");
                    explanations.push("A quick win to get you back on track.");
                    triggerType = 'recovery';
                } else if (practice.difficulty === 'Hard') {
                    weight -= 30; 
                }
            }
        }

        // --- 8. LIFE RHYTHM & TRAJECTORY OPTIMIZATION (Strategic Layer) ---
        
        // Trajectory Roadmap Logic
        const roadmap = input.trajectoryState.roadmap;
        
        if (roadmap.habitsToPause.includes(rule.practiceId)) {
            weight -= WEIGHTS.TRAJECTORY_PENALTY; // Block
            modifiers.push("Paused by Strategy");
        } else if (roadmap.habitsToStabilize.includes(rule.practiceId)) {
            weight += WEIGHTS.TRAJECTORY_BOOST;
            modifiers.push("Strategic Stabilization");
            explanations.unshift("Prioritized to lock in your long-term consistency.");
        } else if (roadmap.habitsToIntroduce.includes(rule.practiceId)) {
            weight += WEIGHTS.TRAJECTORY_BOOST;
            modifiers.push("Next Step");
            explanations.unshift("Recommended as your next strategic growth habit.");
        }

        // --- 9. TIMING ENGINE INFLUENCE ---
        const currentPhase = InterventionTimingEngine.getCircadianPhase();
        const timingRec = InterventionTimingEngine.calculateTimingScore(
            rule.practiceId, 
            currentPhase, 
            input.todaysMetrics, 
            input.userStateGraph, 
            stats
        );

        if (timingRec.timingScore > 50) {
            const timingBoost = Math.floor((timingRec.timingScore - 50) * 1.5); 
            weight += timingBoost;
            if (timingBoost > 20) {
                modifiers.push("Optimal Timing");
                explanations.unshift(timingRec.justification);
            }
        } else if (timingRec.timingScore < 30) {
            weight -= 50; 
        }

        // --- 10. EXPLANATION SYNTHESIS ---
        let finalExplanation = rule.explanation; 
        if (explanations.length > 0) {
            finalExplanation = explanations[0];
        }

        return { weight, modifiers, explanation: finalExplanation, matchedSignals, triggerType };
    }

    // 3. Orchestrator
    static generateGuidanceStack(input: GuidanceInput): { stack: GuidanceStack, logs: any[] } {
        if (!input.goal && input.activeProtocols.length === 0) {
            return { 
                stack: { primary: null, secondary: [], learningSpotlight: null, reflectionPrompt: null, narrative: null, stabilityMode: false },
                logs: []
            };
        }

        const userTags = this.deriveTags(input.profile);
        const today = new Date().toISOString().split('T')[0];
        const graphProfile = UserStateGraphEngine.getProfile(input.userStateGraph);

        const currentPhase = InterventionTimingEngine.getCircadianPhase();
        const prediction = PredictionEngine.runPrediction(
            input.history, 
            { currentState: input.evolutionState, metricsLog: input.evolutionState === 'calibrating' ? [] : [input.todaysMetrics].filter(Boolean) as any, trajectory: {sleep:'stable',energy:'stable',stress:'stable',focus:'stable',consistency:'stable'}, stateStartDate: '' }, 
            input.momentumState, 
            input.protocolStats, 
            currentPhase
        );
        const preventiveSignal = PredictionEngine.getPreventiveIntervention(prediction);

        // 3a. Generate Candidates with Adaptive Weighting
        let candidates = RULES.map(rule => {
            const practice = PRACTICES[rule.practiceId];
            if (!practice) return null;

            const { weight, modifiers, explanation, matchedSignals, triggerType } = this.calculateWeight(
                rule, 
                input, 
                practice, 
                userTags, 
                graphProfile.longTermBias,
                preventiveSignal
            );
            
            return { 
                rule, 
                practice,
                score: weight, 
                explanation, 
                modifiers,
                matchedSignals,
                triggerType
            };
        })
        .filter(item => item !== null && item.score > 0);

        // --- CROSS-DOMAIN RESOLUTION ---
        candidates = CrossDomainLifeEngine.resolveConflicts(
            candidates as any, 
            input.lifeModelState
        ) as any;

        // Sort after resolution
        candidates = candidates.sort((a, b) => b!.score - a!.score);

        // --- COGNITIVE LOAD REGULATION ---
        const { filteredCandidates } = CognitiveLoadEngine.governDelivery(
            candidates,
            input.cognitiveLoadState
        );
        candidates = filteredCandidates;
        const stabilityMode = input.cognitiveLoadState.stabilityMode;

        // 3b. Build Items & Attach Reasoning Output
        const items: GuidanceItem[] = [];
        let primaryTriggerType: 'schedule' | 'friction' | 'recovery' | 'preventive' = 'schedule';

        for (const candidate of candidates) {
            if (!candidate) continue;

            if (items.length === 0) {
                primaryTriggerType = candidate.triggerType;
            }

            const logsToday = input.history.practiceLog.filter(
                log => log.practiceId === candidate.rule.practiceId && log.date.startsWith(today)
            );
            const isCompleted = logsToday.some(log => log.status === 'completed');
            const isSkipped = logsToday.some(log => log.status === 'skipped');
            
            let status: 'pending' | 'completed' | 'skipped' = 'pending';
            if (isCompleted) status = 'completed';
            else if (isSkipped) status = 'skipped';

            items.push({
                ruleId: candidate.rule.id,
                practice: candidate.practice,
                score: candidate.score,
                explanation: candidate.rule.explanation,
                insight: candidate.rule.insight,
                contextReason: candidate.explanation, 
                status: status,
                selectionReason: {
                    protocolId: candidate.practice.id,
                    ruleId: candidate.rule.id,
                    trigger: input.timeOfDay,
                    matchedSignals: candidate.matchedSignals,
                    behaviorModifierApplied: candidate.modifiers,
                    explanation: candidate.explanation,
                    confidenceLevel: candidate.score > 100 ? 'high' : (candidate.score > 60 ? 'medium' : 'low'),
                    triggerType: candidate.triggerType
                }
            });
        }

        // 3c. Form Stack
        let visibleItems = items.filter(i => i.status !== 'skipped');
        if (visibleItems.length === 0) visibleItems = items;

        const primary = visibleItems.length > 0 ? visibleItems[0] : null;
        const secondary = visibleItems.length > 1 ? visibleItems.slice(1, 4) : [];

        // 3d. Learning Spotlight (Suppress if Overload)
        let learningSpotlight: LearningSpotlight | null = null;
        if (primary && !stabilityMode) {
            learningSpotlight = LEARNING_SPOTLIGHTS.find(t => t.relatedCategories.includes(primary.practice.category)) || LEARNING_SPOTLIGHTS[0];
        }

        // 3e. Reflection Prompt (Suppress if Overload)
        let reflectionPrompt: ReflectionPrompt | null = null;
        if (!stabilityMode) {
            const matchingPrompts = REFLECTION_PROMPTS.filter(p => p.timeContext.includes(input.timeOfDay) || p.timeContext.includes('any'));
            if (input.evolutionState === 'struggling') {
                 reflectionPrompt = matchingPrompts[0] || null; 
            } else {
                 const day = new Date().getDate();
                 if (day % 2 === 0) reflectionPrompt = matchingPrompts[0] || null;
            }
        }

        // 3f. Narrative Generation
        let narrative = null;
        if (primary) {
            const narrativeTrigger = primaryTriggerType === 'preventive' ? 'recovery' : primaryTriggerType;
            
            narrative = GuidanceNarrativeEngine.generateDailyGuidance(
                input.userName,
                input.momentumState,
                input.profile,
                primary.practice.title,
                input.todaysMetrics,
                currentPhase,
                narrativeTrigger
            );
        }

        const rawStack: GuidanceStack = {
            primary,
            secondary,
            learningSpotlight,
            reflectionPrompt,
            narrative,
            stabilityMode
        };

        // --- FINAL SAFETY GATEWAY ---
        const { finalStack, newLogs } = BehavioralSafetyEngine.validateGuidance(
            rawStack,
            input,
            input.safetyState
        );

        return { stack: finalStack, logs: newLogs };
    }
}
