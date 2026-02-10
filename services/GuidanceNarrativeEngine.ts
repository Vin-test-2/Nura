
import { 
    NarrativeOutput, 
    NarrativeTone, 
    MomentumState, 
    DiagnosticProfile,
    DailyMetric,
    CircadianPhase,
    InterventionSuggestion
} from '../types';
import { TONE_MAPPING, PHRASE_POOL } from '../data/narrativeRules';
import { InterventionTimingEngine } from './InterventionTimingEngine';

export class GuidanceNarrativeEngine {

    static generateDailyGuidance(
        userName: string | null,
        momentum: MomentumState,
        profile: DiagnosticProfile,
        activeProtocolName: string,
        dailySignals: DailyMetric | undefined,
        currentPhase: CircadianPhase,
        interventionType: InterventionSuggestion['triggerType']
    ): NarrativeOutput {
        
        // 1. Determine Tone
        let tone: NarrativeTone = TONE_MAPPING[momentum.status];
        
        // Override tone if high stress detected (Safety check)
        if (dailySignals && dailySignals.stressLevel >= 4) {
            tone = 'supportive';
        }

        // 2. Select Phrases based on Context
        const name = userName ? userName.split(' ')[0] : 'Friend';
        
        // Opener
        const openers = PHRASE_POOL.openers[currentPhase];
        let opener = this.getRandom(openers).replace('{{name}}', name);

        // Context
        let contexts = PHRASE_POOL.context[tone];
        if (dailySignals && dailySignals.stressLevel >= 4) {
            contexts = PHRASE_POOL.context.stress_high;
        } else if (dailySignals && dailySignals.energyLevel <= 2) {
            contexts = PHRASE_POOL.context.energy_low;
        } else if (interventionType === 'friction') {
            contexts = ["We've detected some friction at this time previously."];
        }
        const context = this.getRandom(contexts);

        // Action
        let actions = PHRASE_POOL.actions.general;
        if (interventionType === 'recovery' || interventionType === 'friction') {
            actions = PHRASE_POOL.actions.specific_boost;
        }
        const action = this.getRandom(actions).replace('{{protocol}}', activeProtocolName);

        // Reassurance
        const goal = profile.goal ? profile.goal.replace('-', ' ') : 'health';
        const reassurance = this.getRandom(PHRASE_POOL.reassurance.standard).replace('{{goal}}', goal);

        // 3. Assemble
        // Logic: If supportive/encouraging, use full flow. If neutral/reinforcing, can be shorter.
        let message = "";
        
        if (tone === 'neutral' || tone === 'reinforcing') {
            message = `${context} ${action} ${reassurance}`;
        } else {
            // Supportive needs more empathy
            message = `${context} ${action} ${reassurance}`;
        }

        // 4. Headline Generation
        let headline = "";
        if (interventionType === 'recovery') headline = "Reset & Recover";
        else if (interventionType === 'friction') headline = "Timing Adjustment";
        else if (currentPhase === 'morning') headline = "Morning Alignment";
        else if (currentPhase === 'evening') headline = "Wind Down";
        else headline = "Daily Focus";

        // Specific overrides for momentum
        if (momentum.status === 'at-risk') headline = "Gentle Reset";
        if (momentum.status === 'rising') headline = "Momentum Building";

        return {
            headline,
            message,
            toneUsed: tone
        };
    }

    private static getRandom(arr: string[]): string {
        return arr[Math.floor(Math.random() * arr.length)];
    }
}
