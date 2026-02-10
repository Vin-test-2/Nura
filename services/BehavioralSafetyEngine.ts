
import { 
    GuidanceStack, 
    GuidanceInput, 
    BehavioralSafetyState, 
    SafetyValidationLog,
    GuidanceItem 
} from '../types';

export class BehavioralSafetyEngine {

    static initialize(): BehavioralSafetyState {
        return {
            interventionTimestamps: [],
            blockedCount: 0,
            recoveryPriorityMode: false,
            lastSafetyCheck: new Date().toISOString(),
            safetyLogs: []
        };
    }

    /**
     * MAIN GATEWAY: Validates and Modifies the Guidance Stack
     */
    static validateGuidance(
        stack: GuidanceStack,
        input: GuidanceInput,
        safetyState: BehavioralSafetyState
    ): { finalStack: GuidanceStack; newLogs: SafetyValidationLog[]; isModified: boolean } {
        
        let modifiedStack = { ...stack };
        const logs: SafetyValidationLog[] = [];
        let isModified = false;

        // 1. Recovery Priority Override
        // If user is in Recovery Phase (Life Rhythm) OR Overload (Cognitive Load), force Recovery Mode
        const isRecoveryNeeded = input.lifeRhythmState.currentPhase === 'RECOVERY' || 
                                 input.cognitiveLoadState.loadLevel === 'OVERLOAD' ||
                                 (input.todaysMetrics && input.todaysMetrics.stressLevel >= 4);

        if (isRecoveryNeeded) {
            const result = this.enforceRecoveryMode(modifiedStack);
            if (result.modified) {
                modifiedStack = result.stack;
                logs.push({
                    timestamp: new Date().toISOString(),
                    actionType: 'MODIFIED',
                    reason: 'Forced Recovery Priority Mode due to high stress/load.',
                    ruleApplied: 'RecoveryOverride'
                });
                isModified = true;
            }
        }

        // 2. Harmful Pattern Detection (Safety Interlock)
        // E.g. Don't suggest Cold Exposure if Stress is Maxed Out
        if (modifiedStack.primary) {
            if (this.isHarmfulCombination(modifiedStack.primary, input)) {
                logs.push({
                    timestamp: new Date().toISOString(),
                    actionType: 'BLOCKED',
                    reason: `Blocked ${modifiedStack.primary.practice.title} due to contraindication with current state.`,
                    originalProtocolId: modifiedStack.primary.practice.id,
                    ruleApplied: 'HarmfulPattern'
                });
                // Fallback: Remove primary or swap
                modifiedStack.primary = null;
                // Try to promote a secondary if safe
                if (modifiedStack.secondary.length > 0) {
                    const safeSecondary = modifiedStack.secondary.find(i => !this.isHarmfulCombination(i, input));
                    if (safeSecondary) {
                        modifiedStack.primary = safeSecondary;
                        modifiedStack.secondary = modifiedStack.secondary.filter(i => i.ruleId !== safeSecondary.ruleId);
                    }
                }
                isModified = true;
            }
        }

        // 3. Intervention Fatigue Guard
        // Check nudges in last 24h. If > 3, suppress non-critical.
        // We use safetyState.interventionTimestamps
        const recentNudges = safetyState.interventionTimestamps.filter(t => {
            return (new Date().getTime() - new Date(t).getTime()) < 24 * 60 * 60 * 1000;
        });

        if (recentNudges.length > 4) {
            // User is being spammed. Suppress everything except 'recovery'.
            if (modifiedStack.primary && modifiedStack.primary.selectionReason?.triggerType !== 'recovery') {
                logs.push({
                    timestamp: new Date().toISOString(),
                    actionType: 'BLOCKED',
                    reason: 'Intervention Fatigue: Too many nudges in 24h.',
                    ruleApplied: 'FatigueGuard'
                });
                modifiedStack.primary = null; // Silence the nudge
                isModified = true;
            }
        }

        // 4. Narrative Tone Sanitization
        // Ensure language is non-coercive
        if (modifiedStack.narrative) {
            const sanitized = this.sanitizeNarrative(modifiedStack.narrative.message, isRecoveryNeeded);
            if (sanitized !== modifiedStack.narrative.message) {
                modifiedStack.narrative = {
                    ...modifiedStack.narrative,
                    message: sanitized
                };
                // Don't log every tone change to avoid spam, but logic applied
            }
        }

        return { finalStack: modifiedStack, newLogs: logs, isModified };
    }

    /**
     * Logic: If recovery is needed, strip out 'Hard' difficulty items and ensure Primary is Recovery category
     */
    private static enforceRecoveryMode(stack: GuidanceStack): { stack: GuidanceStack, modified: boolean } {
        let modified = false;
        const newStack = { ...stack };

        // Filter Secondaries: Remove Hard items
        const safeSecondaries = newStack.secondary.filter(item => item.practice.difficulty !== 'Hard');
        if (safeSecondaries.length !== newStack.secondary.length) {
            newStack.secondary = safeSecondaries;
            modified = true;
        }

        // Check Primary
        if (newStack.primary) {
            if (newStack.primary.practice.difficulty === 'Hard' || 
               (newStack.primary.practice.category !== 'Recovery' && newStack.primary.practice.category !== 'Sleep' && newStack.primary.practice.category !== 'Mental')) {
                
                // Swap with a safer secondary if available
                const safeSwap = safeSecondaries.find(i => i.practice.category === 'Recovery' || i.practice.category === 'Mental');
                
                if (safeSwap) {
                    newStack.secondary.push(newStack.primary); // Move unsafe primary to secondary (will be filtered next cycle or ignored)
                    newStack.primary = safeSwap; // Promote safe one
                    newStack.secondary = newStack.secondary.filter(i => i.ruleId !== safeSwap.ruleId);
                    modified = true;
                } else {
                    // Just nullify if no safe option
                    newStack.primary = null;
                    modified = true;
                }
            }
        }

        return { stack: newStack, modified };
    }

    /**
     * Logic: Detect dangerous context combinations
     */
    private static isHarmfulCombination(item: GuidanceItem, input: GuidanceInput): boolean {
        // Rule 1: High Stress + Cold Exposure (Sympathetic overload)
        if (item.practice.id === 'cold_exposure') {
            if (input.todaysMetrics && input.todaysMetrics.stressLevel >= 4) return true;
        }

        // Rule 2: Sleep Issues + High Intensity Cardio Late Day
        if (item.practice.category === 'Movement' && item.practice.difficulty === 'Hard') {
            if (input.timeOfDay === 'evening' && input.profile.sleepPattern === 'falling_asleep') return true;
        }

        // Rule 3: Burnout + Hard Protocol
        if (input.momentumState.status === 'at-risk' && item.practice.difficulty === 'Hard') {
            return true;
        }

        return false;
    }

    /**
     * Logic: Tone Check & Replacement
     */
    private static sanitizeNarrative(text: string, isRecovery: boolean): string {
        let clean = text;

        // 1. Absolutes removal
        clean = clean.replace(/you must/gi, "consider");
        clean = clean.replace(/always/gi, "try to");
        clean = clean.replace(/never/gi, "avoid if possible");
        clean = clean.replace(/urgent/gi, "timely");

        // 2. Recovery Softening
        if (isRecovery) {
            clean = clean.replace(/push/gi, "ease");
            clean = clean.replace(/challenge/gi, "support");
            
            // Append safety suffix if not present
            if (!clean.includes("listen to your body")) {
                clean += " Listen to your body.";
            }
        }

        return clean;
    }
}
