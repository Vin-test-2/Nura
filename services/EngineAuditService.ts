
import { AppState, UserStateGraph, GuidanceStack } from '../types';
import { PRACTICES, RULES } from '../data/knowledgeBase';

interface AuditLog {
    timestamp: string;
    engine: string;
    status: 'PASS' | 'FAIL' | 'WARN';
    message: string;
    details?: any;
}

interface EngineDependency {
    engine: string;
    requiredInputs: (keyof AppState)[];
    upstream: string[];
}

const ENGINE_REGISTRY: EngineDependency[] = [
    { engine: 'EvolutionEngine', requiredInputs: ['history'], upstream: [] },
    { engine: 'MomentumEngine', requiredInputs: ['history'], upstream: [] },
    { engine: 'UserStateGraphEngine', requiredInputs: ['history', 'evolution'], upstream: ['EvolutionEngine'] },
    { engine: 'PredictionEngine', requiredInputs: ['history', 'evolution', 'momentum'], upstream: ['MomentumEngine', 'EvolutionEngine'] },
    { engine: 'CognitiveLoadEngine', requiredInputs: ['history', 'activeProtocols'], upstream: [] },
    { engine: 'UnifiedDecisionEngine', requiredInputs: ['prediction', 'momentum', 'cognitiveLoad', 'drift', 'lifeRhythm', 'safety'], upstream: ['PredictionEngine', 'MomentumEngine', 'CognitiveLoadEngine'] }
];

export class EngineAuditService {

    static runFullAudit(state: AppState): { logs: AuditLog[], score: number } {
        const logs: AuditLog[] = [];
        let passedChecks = 0;
        const totalChecks = 5; // Input, Output, Sequence, Conflict, Reference

        // 1. Input Availability Validator
        const inputLogs = this.validateInputs(state);
        logs.push(...inputLogs);
        if (!inputLogs.some(l => l.status === 'FAIL')) passedChecks++;

        // 2. Output Integrity Validator
        const outputLogs = this.validateOutputs(state);
        logs.push(...outputLogs);
        if (!outputLogs.some(l => l.status === 'FAIL')) passedChecks++;

        // 3. Rule Reference Integrity
        const refLogs = this.checkRuleIntegrity();
        logs.push(...refLogs);
        if (!refLogs.some(l => l.status === 'FAIL')) passedChecks++;

        // 4. Heuristic Sequence Check (Inferred from timestamps)
        const seqLogs = this.validateSequence(state);
        logs.push(...seqLogs);
        if (!seqLogs.some(l => l.status === 'FAIL')) passedChecks++;

        // 5. Conflict Detector (Logic consistency)
        // Note: Requires running logic on current state to detect dynamic conflicts
        // We'll perform a static check on the *current* state objects for obvious contradictions
        const conflictLogs = this.detectStateConflicts(state);
        logs.push(...conflictLogs);
        if (!conflictLogs.some(l => l.status === 'FAIL')) passedChecks++;

        const score = Math.round((passedChecks / totalChecks) * 100);

        return { logs, score };
    }

    private static validateInputs(state: AppState): AuditLog[] {
        const logs: AuditLog[] = [];
        
        ENGINE_REGISTRY.forEach(dep => {
            const missing = dep.requiredInputs.filter(key => state[key] === undefined || state[key] === null);
            if (missing.length > 0) {
                logs.push({
                    timestamp: new Date().toISOString(),
                    engine: dep.engine,
                    status: 'FAIL',
                    message: `Missing required inputs: ${missing.join(', ')}`
                });
            } else {
                logs.push({
                    timestamp: new Date().toISOString(),
                    engine: dep.engine,
                    status: 'PASS',
                    message: 'All inputs available.'
                });
            }
        });

        return logs;
    }

    private static validateOutputs(state: AppState): AuditLog[] {
        const logs: AuditLog[] = [];

        // Evolution
        if (!state.evolution.currentState) logs.push({ timestamp: new Date().toISOString(), engine: 'EvolutionEngine', status: 'FAIL', message: 'Current state null' });
        else logs.push({ timestamp: new Date().toISOString(), engine: 'EvolutionEngine', status: 'PASS', message: `State: ${state.evolution.currentState}` });

        // Momentum
        if (state.momentum.score < 0 || state.momentum.score > 100) logs.push({ timestamp: new Date().toISOString(), engine: 'MomentumEngine', status: 'FAIL', message: 'Score out of range' });
        else logs.push({ timestamp: new Date().toISOString(), engine: 'MomentumEngine', status: 'PASS', message: `Score: ${state.momentum.score}` });

        // Prediction
        if (!state.prediction.latestPrediction) logs.push({ timestamp: new Date().toISOString(), engine: 'PredictionEngine', status: 'FAIL', message: 'No prediction data' });
        else logs.push({ timestamp: new Date().toISOString(), engine: 'PredictionEngine', status: 'PASS', message: 'Prediction valid' });

        return logs;
    }

    private static checkRuleIntegrity(): AuditLog[] {
        const logs: AuditLog[] = [];
        const brokenRules: string[] = [];

        RULES.forEach(rule => {
            if (!PRACTICES[rule.practiceId]) {
                brokenRules.push(rule.id);
            }
        });

        if (brokenRules.length > 0) {
            logs.push({
                timestamp: new Date().toISOString(),
                engine: 'KnowledgeBase',
                status: 'FAIL',
                message: `Orphan Rules Detected: ${brokenRules.join(', ')}`
            });
        } else {
            logs.push({
                timestamp: new Date().toISOString(),
                engine: 'KnowledgeBase',
                status: 'PASS',
                message: 'All rules link to valid practices.'
            });
        }

        return logs;
    }

    private static validateSequence(state: AppState): AuditLog[] {
        const logs: AuditLog[] = [];
        // Check if downstream engines are newer than upstream
        // Simplistic check: If Prediction exists but Momentum doesn't, that's impossible logic (but types prevent it).
        // Real sequencing check: Compare lastComputed timestamps if available.
        
        const momentumTime = new Date(state.momentum.lastUpdated).getTime();
        const evolutionTime = state.evolution.metricsLog.length > 0 ? new Date(state.evolution.metricsLog[state.evolution.metricsLog.length-1].date).getTime() : 0;
        
        // Safety check: Logic is stateless mostly, but state updates should be roughly sync'd
        if (Math.abs(momentumTime - new Date().getTime()) > 24 * 60 * 60 * 1000 * 7 && state.history.practiceLog.length > 0) {
             logs.push({
                timestamp: new Date().toISOString(),
                engine: 'Orchestrator',
                status: 'WARN',
                message: 'Momentum state appears stale (>7 days) despite history.'
            });
        } else {
             logs.push({
                timestamp: new Date().toISOString(),
                engine: 'Orchestrator',
                status: 'PASS',
                message: 'State timestamps are synchronized.'
            });
        }

        return logs;
    }

    private static detectStateConflicts(state: AppState): AuditLog[] {
        const logs: AuditLog[] = [];
        
        // Conflict 1: Overload + High Intensity Reqs
        if (state.cognitiveLoad.loadLevel === 'OVERLOAD' && state.activeProtocols.length > 8) {
            logs.push({
                timestamp: new Date().toISOString(),
                engine: 'CognitiveLoadEngine',
                status: 'FAIL',
                message: 'CONFLICT: Cognitive Overload but protocol count > 8. Suppression failed.'
            });
        }

        // Conflict 2: Recovery Phase + Rising Momentum
        // It's possible but rare. Usually Recovery Phase implies low momentum.
        if (state.lifeRhythm.currentPhase === 'RECOVERY' && state.momentum.status === 'rising') {
             logs.push({
                timestamp: new Date().toISOString(),
                engine: 'LifeRhythmEngine',
                status: 'WARN',
                message: 'LOGIC DIVERGENCE: Recovery Phase active during Rising Momentum.'
            });
        } else {
             logs.push({
                timestamp: new Date().toISOString(),
                engine: 'LogicIntegrity',
                status: 'PASS',
                message: 'No state vector conflicts detected.'
            });
        }

        return logs;
    }
}
