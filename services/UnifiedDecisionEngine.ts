
import { 
    GuidanceInput, 
    GuidanceStack, 
    GuidanceItem, 
    GuidanceSelectionReason,
    GuidanceRule,
    Practice,
    SafetyValidationLog
} from '../types';
import { RULES, PRACTICES, LEARNING_SPOTLIGHTS, REFLECTION_PROMPTS } from '../data/knowledgeBase';
import { CognitiveLoadEngine } from './CognitiveLoadEngine';
import { InterventionTimingEngine } from './InterventionTimingEngine';
import { GuidanceNarrativeEngine } from './GuidanceNarrativeEngine';
import { PredictionEngine } from './PredictionEngine';
import { HabitDriftEngine } from './HabitDriftEngine';
import { CrossDomainLifeEngine } from './CrossDomainLifeEngine';
import { BehavioralSafetyEngine } from './BehavioralSafetyEngine';

interface CandidateIntervention {
    rule: GuidanceRule;
    practice: Practice;
    baseScore: number;
    finalScore: number;
    scoringFactors: string[];
    triggerType: 'schedule' | 'friction' | 'recovery' | 'preventive';
}

export class UnifiedDecisionEngine {

    /**
     * MAIN PIPELINE EXECUTION
     * Deterministic execution under 50ms.
     */
    static execute(input: GuidanceInput): { stack: GuidanceStack, logs: SafetyValidationLog[], decisionLog: any } {
        const startTime = performance.now();
        const decisionLog: any = { timestamp: new Date().toISOString(), stages: {} };

        // --- STAGE 1: CONTEXT ASSEMBLY ---
        const context = this.assembleContext(input);
        decisionLog.stages.context = context;

        // --- STAGE 2: CANDIDATE GUIDANCE POOL ---
        // Collect all possible interventions (Active protocols + Preventive suggestions + Recovery needs)
        const candidates = this.generateCandidatePool(input, context);
        decisionLog.stages.poolSize = candidates.length;

        // --- STAGE 3: MULTI-FACTOR SCORING ---
        // Score each candidate based on Relevance, Timing, Momentum, Risk, and Load Compatibility
        const scoredCandidates = this.scoreCandidates(candidates, input, context);
        decisionLog.stages.scoredTop5 = scoredCandidates.slice(0, 5).map(c => ({ id: c.rule.id, score: c.finalScore }));

        // --- STAGE 4: COGNITIVE LOAD GATE ---
        // Filter based on capacity (max 3 actions, suppress low priority if overload)
        const gatedCandidates = this.applyCognitiveGate(scoredCandidates, input);
        decisionLog.stages.gatedCount = gatedCandidates.length;

        // --- STAGE 5: FINAL GUIDANCE SELECTION & NARRATIVE ---
        const { stack: finalOutput, safetyLogs } = this.constructFinalOutput(gatedCandidates, input, context);
        
        const executionTime = performance.now() - startTime;
        decisionLog.performance = { executionTimeMs: executionTime };

        // Log to console in dev mode (simulating /logs/guidance_decision_log.json)
        if (process.env.NODE_ENV === 'development') {
            console.debug('UGDL Decision Log:', decisionLog);
        }

        return { stack: finalOutput, logs: safetyLogs, decisionLog };
    }

    // -------------------------------------------------------------------------
    // PIPELINE STAGE IMPLEMENTATIONS
    // -------------------------------------------------------------------------

    private static assembleContext(input: GuidanceInput) {
        // Synthesize high-level signals from raw engine inputs
        return {
            focusGoal: input.goal,
            momentumScore: input.momentumState.score,
            isAtRisk: input.momentumState.status === 'at-risk' || input.predictionState.latestPrediction.riskLevel === 'HIGH',
            cognitiveLoadLevel: input.cognitiveLoadState.loadLevel,
            currentPhase: InterventionTimingEngine.getCircadianPhase(),
            activeDrift: Object.keys(input.driftState.drifts).length > 0,
            stressLoad: input.todaysMetrics?.stressLevel || 3,
            energyLevel: input.todaysMetrics?.energyLevel || 3,
            recoveryMode: input.lifeRhythmState.currentPhase === 'RECOVERY' || input.safetyState.recoveryPriorityMode
        };
    }

    private static generateCandidatePool(input: GuidanceInput, context: any): CandidateIntervention[] {
        const pool: CandidateIntervention[] = [];

        RULES.forEach(rule => {
            const practice = PRACTICES[rule.practiceId];
            if (!practice) return;

            // Base inclusion criteria
            let isCandidate = false;
            let triggerType: CandidateIntervention['triggerType'] = 'schedule';

            // 1. Is it an active protocol?
            if (input.activeProtocols.includes(rule.practiceId)) {
                isCandidate = true;
            }

            // 2. Is it a preventive intervention? (Prediction Engine)
            const preventiveSignal = PredictionEngine.getPreventiveIntervention(input.predictionState.latestPrediction);
            if (preventiveSignal) {
                // Heuristic mapping of signal to practice categories
                if (preventiveSignal === 'energy_reset' && (practice.category === 'Recovery' || practice.category === 'Movement')) {
                    isCandidate = true;
                    triggerType = 'preventive';
                }
                if (preventiveSignal === 'stress_reset' && (practice.category === 'Mental' || practice.category === 'Recovery')) {
                    isCandidate = true;
                    triggerType = 'preventive';
                }
            }

            // 3. Is it a Drift Recovery suggestion?
            if (input.driftState.drifts[rule.practiceId]) {
                const strategy = HabitDriftEngine.getStabilizationStrategy(input.driftState.drifts[rule.practiceId]);
                if (strategy.weightBoost > 0) {
                    isCandidate = true; // Ensure it's in the pool even if not technically "active" (though drift implies active)
                    triggerType = 'recovery';
                }
            }

            if (isCandidate) {
                pool.push({
                    rule,
                    practice,
                    baseScore: rule.basePriority,
                    finalScore: 0,
                    scoringFactors: [],
                    triggerType
                });
            }
        });

        return pool;
    }

    private static scoreCandidates(pool: CandidateIntervention[], input: GuidanceInput, context: any): CandidateIntervention[] {
        return pool.map(candidate => {
            let score = candidate.baseScore;
            const factors: string[] = [];

            // 1. Relevance Weight (Goal Match)
            if (input.goal && candidate.rule.allowedGoals.includes(input.goal)) {
                score += 30;
                factors.push('Goal Match');
            }

            // 2. Timing Fit (Intervention Timing Engine)
            const timing = InterventionTimingEngine.calculateTimingScore(
                candidate.rule.practiceId,
                context.currentPhase,
                input.todaysMetrics,
                input.userStateGraph,
                input.protocolStats[candidate.rule.practiceId] || { completionsCount: 0, skippedCount: 0, ignoredCount: 0, lastCompletedDate: null, lastShownDate: null }
            );
            
            // Normalize timing score (0-100) to additive weight
            const timingWeight = (timing.timingScore - 50); // +/- 50 range
            score += timingWeight;
            if (timingWeight > 10) factors.push('Optimal Timing');
            if (timingWeight < -20) factors.push('Poor Timing');

            // 3. Momentum & Adherence Fit
            if (context.isAtRisk && candidate.practice.difficulty === 'Easy') {
                score += 25;
                factors.push('Momentum Rebuilder');
            }
            if (context.isAtRisk && candidate.practice.difficulty === 'Hard') {
                score -= 30;
                factors.push('Too Hard for Risk State');
            }

            // 4. Preventive/Risk Weight
            if (candidate.triggerType === 'preventive') {
                score += 40;
                factors.push('Preventive Intervention');
            }

            // 5. Cognitive Load Compatibility
            if (context.cognitiveLoadLevel === 'HIGH' || context.cognitiveLoadLevel === 'OVERLOAD') {
                if (candidate.practice.difficulty === 'Hard' && candidate.triggerType !== 'recovery') {
                    score -= 50;
                    factors.push('Load Incompatible');
                }
            }

            // 6. Cross-Domain Life Model (Capacity Check)
            if (input.lifeModelState.capacityScore < 30 && candidate.practice.difficulty === 'Hard') {
                score -= 500; // Hard block
                factors.push('Capacity Block');
            }

            // 7. Recent Completion Penalty
            const today = new Date().toISOString().split('T')[0];
            const stats = input.protocolStats[candidate.rule.practiceId];
            if (stats && stats.lastCompletedDate?.startsWith(today)) {
                score -= 200; // Push to bottom if done
                factors.push('Completed Today');
            }

            candidate.finalScore = score;
            candidate.scoringFactors = factors;
            return candidate;
        }).sort((a, b) => b.finalScore - a.finalScore);
    }

    private static applyCognitiveGate(ranked: CandidateIntervention[], input: GuidanceInput): CandidateIntervention[] {
        // Pass through CognitiveLoadEngine's governance logic
        // We adapt the format to match what CognitiveLoadEngine expects or just reimplement the simple logic here for UGDL purity.
        // Let's implement the specific logic requested: "max 3 actions per cycle"
        
        let limit = 3;
        if (input.cognitiveLoadState.loadLevel === 'HIGH') limit = 2;
        if (input.cognitiveLoadState.loadLevel === 'OVERLOAD') limit = 1;

        // Filter out items with very low scores (noise)
        let filtered = ranked.filter(c => c.finalScore > 0);

        // Deduplicate Protocol Categories if Overloaded (e.g. don't show 3 different breathwork exercises)
        if (input.cognitiveLoadState.activeSuppression) {
            const seenCategories = new Set();
            filtered = filtered.filter(c => {
                if (seenCategories.has(c.practice.category)) return false;
                seenCategories.add(c.practice.category);
                return true;
            });
        }

        return filtered.slice(0, limit);
    }

    private static constructFinalOutput(candidates: CandidateIntervention[], input: GuidanceInput, context: any): { stack: GuidanceStack, safetyLogs: SafetyValidationLog[] } {
        // Convert to GuidanceItems
        const items: GuidanceItem[] = candidates.map(c => {
            const reason: GuidanceSelectionReason = {
                protocolId: c.practice.id,
                ruleId: c.rule.id,
                trigger: context.currentPhase,
                matchedSignals: c.scoringFactors,
                behaviorModifierApplied: c.scoringFactors,
                explanation: c.rule.explanation,
                confidenceLevel: c.finalScore > 80 ? 'high' : 'medium',
                triggerType: c.triggerType
            };

            const today = new Date().toISOString().split('T')[0];
            const stats = input.protocolStats[c.rule.practiceId];
            let status: 'pending' | 'completed' | 'skipped' = 'pending';
            if (stats && stats.lastCompletedDate?.startsWith(today)) status = 'completed';

            return {
                ruleId: c.rule.id,
                practice: c.practice,
                score: c.finalScore,
                explanation: c.rule.explanation,
                insight: c.rule.insight,
                contextReason: c.scoringFactors.includes('Preventive Intervention') ? 'Preventive Measure' : 
                               c.scoringFactors.includes('Momentum Rebuilder') ? 'Quick Win' : 
                               c.scoringFactors.includes('Goal Match') ? `For ${input.goal}` : 'Daily Recommendation',
                status: status,
                selectionReason: reason
            };
        });

        // Split Primary vs Secondary
        const primary = items.length > 0 ? items[0] : null;
        const secondary = items.length > 1 ? items.slice(1) : [];

        // Generate Narrative using Narrative Engine
        let narrative = null;
        if (primary) {
            narrative = GuidanceNarrativeEngine.generateDailyGuidance(
                input.userName,
                input.momentumState,
                input.profile,
                primary.practice.title,
                input.todaysMetrics,
                context.currentPhase,
                primary.selectionReason?.triggerType || 'schedule'
            );
        }

        // Learning Spotlight (Integration)
        const learningSpotlight = primary ? 
            (LEARNING_SPOTLIGHTS.find(l => l.relatedCategories.includes(primary.practice.category)) || LEARNING_SPOTLIGHTS[0]) 
            : null;

        // Reflection Prompt
        const reflectionPrompt = !context.recoveryMode ? 
            (REFLECTION_PROMPTS.find(p => p.timeContext.includes(context.currentPhase) || p.timeContext.includes('any')) || null) 
            : null;

        // Final Safety Check (BehavioralSafetyEngine)
        const rawStack: GuidanceStack = {
            primary,
            secondary,
            learningSpotlight,
            reflectionPrompt,
            narrative,
            stabilityMode: context.recoveryMode
        };

        const safetyResult = BehavioralSafetyEngine.validateGuidance(rawStack, input, input.safetyState);
        
        return { stack: safetyResult.finalStack, safetyLogs: safetyResult.newLogs };
    }
}
