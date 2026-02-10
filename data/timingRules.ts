
import { TimingRule } from '../types';

export const TIMING_RULES: Record<string, TimingRule> = {
    // Sleep / Morning
    'sunlight_viewing': {
        protocolId: 'sunlight_viewing',
        preferredPhase: ['morning'],
        hardConstraint: 'morning',
        durationWindowMin: 0,
        durationWindowMax: 120, // 2 hours after wake
        isReactive: false
    },
    'caffeine_delay': {
        protocolId: 'caffeine_delay',
        preferredPhase: ['morning'],
        durationWindowMin: 0,
        durationWindowMax: 240,
        isReactive: false
    },
    // Energy / Movement
    'cold_exposure': {
        protocolId: 'cold_exposure',
        preferredPhase: ['morning'],
        durationWindowMin: 0,
        durationWindowMax: 180,
        isReactive: true // Can be used for acute energy
    },
    'protein_breakfast': {
        protocolId: 'protein_breakfast',
        preferredPhase: ['morning'],
        durationWindowMin: 30,
        durationWindowMax: 180,
        isReactive: false
    },
    'fasted_walk': {
        protocolId: 'fasted_walk',
        preferredPhase: ['morning'],
        durationWindowMin: 0,
        durationWindowMax: 120,
        isReactive: false
    },
    'zone2_cardio': {
        protocolId: 'zone2_cardio',
        preferredPhase: ['morning', 'midday'],
        durationWindowMin: 60,
        durationWindowMax: 600, // 10 hours
        isReactive: false
    },
    // Recovery / Dip
    'nsdr': {
        protocolId: 'nsdr',
        preferredPhase: ['dip', 'evening'], // Good for dip or sleep onset
        durationWindowMin: 360, // 6 hours after wake
        durationWindowMax: 960, // 16 hours after wake
        isReactive: true // Good for stress
    },
    // Stress
    'physiological_sigh': {
        protocolId: 'physiological_sigh',
        preferredPhase: ['morning', 'midday', 'dip', 'evening'],
        durationWindowMin: 0,
        durationWindowMax: 1440,
        isReactive: true // Highly reactive
    },
    // Evening
    'tech_sunset': {
        protocolId: 'tech_sunset',
        preferredPhase: ['evening'],
        hardConstraint: 'evening',
        durationWindowMin: 720, // 12 hours after wake
        durationWindowMax: 1440,
        isReactive: false
    }
};
