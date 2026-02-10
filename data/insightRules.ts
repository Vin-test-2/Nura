
export const INSIGHT_TEMPLATES = {
    consistency_high: {
        positive: "You've been incredibly consistent this week.",
        insight: "Your adherence rate is {{rate}}%, showing strong habit formation.",
        adjustment: "This is a great foundation to layer in slightly more intensity.",
        reinforcement: "Excellent momentum."
    },
    consistency_improving: {
        positive: "You're finding your rhythm.",
        insight: "Your consistency is up {{delta}}% compared to last week.",
        adjustment: "Stick to this pace—it's working.",
        reinforcement: "You're building something sustainable."
    },
    consistency_low: {
        positive: "It was a challenging week, and that's okay.",
        insight: "We noticed some friction, particularly in the {{timeblock}}.",
        adjustment: "Let's simplify. Focus on just one key protocol next week.",
        reinforcement: "Small steps rebuild momentum."
    },
    friction_morning: {
        positive: "You're starting strong, but hitting a snag.",
        insight: "Morning protocols were skipped {{count}} times this week.",
        adjustment: "Try preparing your environment the night before.",
        reinforcement: "Mornings set the tone."
    },
    friction_evening: {
        positive: "Your day starts well, but evenings get tricky.",
        insight: "Wind-down routines were missed {{count}} times.",
        adjustment: "Set a 'tech sunset' alarm 30 mins earlier.",
        reinforcement: "Protect your rest."
    },
    recovery_detected: {
        positive: "Welcome back to your routine.",
        insight: "You successfully logged practices after a break.",
        adjustment: "Keep the volume low for now to avoid burnout.",
        reinforcement: "Resilience is about the return."
    }
};

export const PATTERN_RULES = {
    high_adherence_threshold: 0.8, // 80% completion
    low_adherence_threshold: 0.4,  // 40% completion
    improvement_threshold: 0.15,   // 15% increase
    significant_friction_count: 3  // 3 misses in a specific context
};
