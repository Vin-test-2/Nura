
import { MomentumStatus, NarrativeTone, CircadianPhase } from '../types';

export const TONE_MAPPING: Record<MomentumStatus, NarrativeTone> = {
    'rising': 'reinforcing',
    'stable': 'neutral',
    'slowing': 'supportive',
    'at-risk': 'supportive',
    'recovery': 'encouraging'
};

export const PHRASE_POOL = {
    openers: {
        morning: [
            "Good morning, {{name}}.",
            "Setting the tone for the day.",
            "Let's align your rhythm early.",
            "A fresh start today."
        ],
        midday: [
            "Mid-day check-in.",
            "Keeping energy stable.",
            "Staying on track.",
            "Maintaining focus."
        ],
        dip: [
            "Afternoon reset.",
            "Managing the natural dip.",
            "Recharging for the evening.",
            "Steadying the ship."
        ],
        evening: [
            "Preparing for rest.",
            "Winding down.",
            "Closing the day.",
            "Setting up tomorrow."
        ]
    },
    context: {
        reinforcing: [
            "You are building strong consistency.",
            "Your momentum is excellent right now.",
            "You're hitting a great rhythm.",
            "Consistency is compounding."
        ],
        neutral: [
            "Maintaining your current rhythm supports steady progress.",
            "Small daily actions are the key.",
            "Staying consistent is the goal.",
            "Simple adherence builds long-term results."
        ],
        supportive: [
            "Today is a gentle reset point—small steps are enough.",
            "No need to overdo it, just keep the habit alive.",
            "Focus on just one thing right now.",
            "Consistency beats intensity."
        ],
        encouraging: [
            "Resuming small actions helps momentum return quickly.",
            "Great to see you back.",
            "A simple win today puts you back on track.",
            "Just one action is a victory."
        ],
        stress_high: [
            "Your nervous system seems active; let's calm it down.",
            "Focus on regulation before exertion.",
            "Prioritize recovery right now."
        ],
        energy_low: [
            "Energy is limited, so we'll keep this efficient.",
            "Let's boost alertness without caffeine.",
            "A gentle reset for your energy levels."
        ]
    },
    actions: {
        general: [
            "{{protocol}} fits well here.",
            "Try {{protocol}} for a few minutes.",
            "Consider {{protocol}} right now.",
            "A quick {{protocol}} session."
        ],
        specific_boost: [
            "{{protocol}} can provide that lift.",
            "Use {{protocol}} to reset.",
            "{{protocol}} is highly effective for this."
        ]
    },
    reassurance: {
        standard: [
            "You don't need anything intense—a few minutes is enough.",
            "Just going through the motions counts.",
            "It doesn't have to be perfect.",
            "This supports your {{goal}} goal."
        ]
    }
};

// Templates combine phrases. 
// Structure: [Opener] + [Context] + [Action] + [Reassurance]
export const NARRATIVE_TEMPLATES = [
    {
        id: 'standard_flow',
        structure: ['opener', 'context', 'action', 'reassurance']
    },
    {
        id: 'short_flow',
        structure: ['opener', 'action', 'reassurance']
    },
    {
        id: 'urgent_flow',
        structure: ['context', 'action'] // For high stress/acute needs
    }
];
