
export const MOMENTUM_RULES = {
    weights: {
        consistency: 0.35,
        completionRate: 0.25,
        streakStrength: 0.20,
        recoverySpeed: 0.10,
        frictionPenalty: 0.10
    },
    thresholds: {
        rising: 75,
        stable: 50,
        slowing: 30,
        atRisk: 15
    },
    streak: {
        formationThreshold: 3, // Days considered "forming"
        stabilizationThreshold: 21, // Days considered "stable"
        pauseGracePeriod: 1 // Days allowed to miss before reset (1 day miss = pause)
    },
    drift: {
        significantDrop: 0.20 // 20% drop triggers drift alert
    }
};
