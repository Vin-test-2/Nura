
import { Practice, PracticeStep, GuidanceRule, LearningSpotlight, ReflectionPrompt } from '../types';

export { Practice, PracticeStep, GuidanceRule, LearningSpotlight, ReflectionPrompt };

// Update Practices with IDs - Sanitized to remove specific expert attribution
export const PRACTICES: Record<string, Practice> = {
    'sunlight_viewing': {
        id: 'sunlight_viewing',
        title: 'Morning Sunlight Viewing',
        description: 'View outdoor sky for 10 minutes within an hour of waking to set circadian rhythm.',
        category: 'Sleep',
        icon: 'wb_sunny',
        bgImage: 'https://images.unsplash.com/photo-1506459225024-1428097a7e18?w=800&q=80',
        durationMinutes: 10,
        difficulty: 'Easy',
        defaultAssignedGoals: ['sleep', 'energy', 'mood'],
        steps: [
            { title: "Within 30-60 Minutes", description: "View sunlight as soon as possible after waking up." },
            { title: "Get Outside", description: "Go outside. Window glass filters out specific light spectrums." },
            { title: "Duration", description: "Clear day: 5-10 mins. Cloudy day: 10-20 mins." },
            { title: "Safety", description: "Never look directly at the sun." }
        ],
        whyItHelps: "Viewing sunlight in the morning sets your central circadian clock, promoting wakefulness and timing sleep hormone release later."
    },
    'caffeine_delay': {
        id: 'caffeine_delay',
        title: 'Caffeine Timing',
        description: 'Wait 90 minutes before first caffeine intake to allow natural wakefulness signals.',
        category: 'Diet',
        icon: 'local_cafe',
        bgImage: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&q=80',
        durationMinutes: 90,
        difficulty: 'Medium',
        defaultAssignedGoals: ['sleep', 'energy'],
        steps: [
            { title: "Wake Up", description: "Hydrate with water first." },
            { title: "Wait 90 Minutes", description: "Allow your body to naturally clear sleep pressure molecules." },
            { title: "Consume Caffeine", description: "Enjoy your coffee or tea without the afternoon crash." }
        ],
        whyItHelps: "Delaying caffeine allows your body to naturally clear adenosine, preventing an energy crash when the caffeine wears off."
    },
    'cold_exposure': {
        id: 'cold_exposure',
        title: 'Cold Exposure',
        description: 'Uncomfortably cold shower or immersion to promote alertness.',
        category: 'Recovery',
        icon: 'ac_unit',
        bgImage: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&q=80',
        durationMinutes: 2,
        difficulty: 'Hard',
        defaultAssignedGoals: ['energy', 'fat-loss', 'recovery'],
        steps: [
            { title: "Prepare", description: "Start with a warm shower if needed." },
            { title: "Turn to Cold", description: "Make the water uncomfortably cold." },
            { title: "Breathe", description: "Focus on calming your breath. Stay for 30-60 seconds." }
        ],
        whyItHelps: "Cold exposure can increase alertness-promoting neurotransmitters, improving focus and mood."
    },
    'nsdr': {
        id: 'nsdr',
        title: 'Non-Sleep Deep Rest',
        description: 'A guided relaxation state to restore mental energy.',
        category: 'Mental',
        icon: 'self_improvement',
        bgImage: 'https://images.unsplash.com/photo-1544367563-12123d895029?w=800&q=80',
        durationMinutes: 15,
        difficulty: 'Easy',
        defaultAssignedGoals: ['stress', 'sleep', 'energy'],
        steps: [
            { title: "Find Quiet Spot", description: "Lie down or sit comfortably." },
            { title: "Listen to Guide", description: "Use a guided audio track." },
            { title: "Relax", description: "Follow instructions to relax your body." }
        ],
        whyItHelps: "Deep rest protocols mimic the restorative brain wave patterns of sleep, facilitating recovery without sleep inertia."
    },
    'physiological_sigh': {
        id: 'physiological_sigh',
        title: 'Physiological Sigh',
        description: 'Double inhale, long exhale. A fast way to reduce acute stress.',
        category: 'Mental',
        icon: 'air',
        bgImage: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
        durationMinutes: 1,
        difficulty: 'Easy',
        defaultAssignedGoals: ['stress'],
        steps: [
            { title: "Inhale #1", description: "Deep inhale through nose." },
            { title: "Inhale #2", description: "Short second inhale to top it off." },
            { title: "Exhale", description: "Long exhale through mouth." }
        ],
        whyItHelps: "This breathing pattern helps offload carbon dioxide from the lungs and signals the nervous system to calm down."
    },
    'zone2_cardio': {
        id: 'zone2_cardio',
        title: 'Zone 2 Training',
        description: 'Steady state cardio where you can hold a conversation.',
        category: 'Movement',
        icon: 'monitor_heart',
        bgImage: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80',
        durationMinutes: 45,
        difficulty: 'Medium',
        defaultAssignedGoals: ['longevity', 'fat-loss', 'energy'],
        steps: [
            { title: "Activity", description: "Run, cycle, row, or ruck." },
            { title: "Intensity", description: "Maintain conversation pace." },
            { title: "Duration", description: "45-60 minutes." }
        ],
        whyItHelps: "Low intensity sustained movement supports cardiovascular health and metabolic efficiency."
    },
    'protein_breakfast': {
        id: 'protein_breakfast',
        title: 'Protein-First Breakfast',
        description: 'Include protein in your first meal to support stable energy.',
        category: 'Diet',
        icon: 'egg_alt',
        bgImage: 'https://images.unsplash.com/photo-1525351484163-7529414395d8?w=800&q=80',
        durationMinutes: 15,
        difficulty: 'Easy',
        defaultAssignedGoals: ['fat-loss', 'muscle', 'energy'],
        steps: [
            { title: "Plan", description: "Eggs, yogurt, or lean meat." },
            { title: "Measure", description: "Aim for a substantial serving." }
        ],
        whyItHelps: "Protein contributes to satiety and provides essential amino acids for repair."
    },
    'fasted_walk': {
        id: 'fasted_walk',
        title: 'Fasted Walk',
        description: 'Low intensity movement before eating.',
        category: 'Movement',
        icon: 'directions_walk',
        bgImage: 'https://images.unsplash.com/photo-1496337589254-7e19d01cec44?w=800&q=80',
        durationMinutes: 20,
        difficulty: 'Easy',
        defaultAssignedGoals: ['fat-loss'],
        steps: [
            { title: "Move", description: "Walk 20-30 mins before eating." }
        ],
        whyItHelps: "Movement in a fasted state can support metabolic flexibility and insulin sensitivity."
    },
    'tech_sunset': {
        id: 'tech_sunset',
        title: 'Tech Sunset',
        description: 'Eliminate bright screens 60-90 mins before bed.',
        category: 'Environment',
        icon: 'phone_disabled',
        bgImage: 'https://images.unsplash.com/photo-1517137879134-48acf67b972d?w=800&q=80',
        durationMinutes: 60,
        difficulty: 'Medium',
        defaultAssignedGoals: ['sleep'],
        steps: [
            { title: "Dim Lights", description: "Switch to lamps." },
            { title: "Devices Away", description: "No screens 1hr before bed." }
        ],
        whyItHelps: "Bright light in the evening suppresses melatonin production, making it harder to fall asleep."
    }
};

export const RULES: GuidanceRule[] = [
    // Sleep Rules
    {
        id: 'rule_sunlight_morning',
        practiceId: 'sunlight_viewing',
        allowedGoals: ['sleep', 'energy', 'stress', 'longevity'],
        requiredTags: [],
        bonusTags: ['sleep_onset_issue', 'energy_morning_slump', 'stress_high'],
        timeContext: ['morning'],
        basePriority: 100,
        explanation: 'Setting your internal clock is a key signal for sleep timing.',
        insight: 'Direct sunlight exposure signals your brain to align its wake/sleep cycle.'
    },
    {
        id: 'rule_caffeine_delay',
        practiceId: 'caffeine_delay',
        allowedGoals: ['sleep', 'energy'],
        requiredTags: [],
        bonusTags: ['sleep_maintenance_issue', 'caffeine_dependency', 'energy_afternoon_slump'],
        timeContext: ['morning'],
        basePriority: 80,
        explanation: 'Allowing wakefulness signals to rise naturally helps prevent an afternoon energy crash.',
        insight: 'Delaying caffeine intake can help avoid the mid-day dip often associated with early consumption.'
    },
    // Energy Rules
    {
        id: 'rule_cold_exposure',
        practiceId: 'cold_exposure',
        allowedGoals: ['energy', 'fat-loss', 'stress'],
        requiredTags: [],
        bonusTags: ['energy_morning_slump', 'recovery_high'],
        timeContext: ['morning'],
        basePriority: 70,
        explanation: 'Acute cold stress triggers alertness mechanisms.',
        insight: 'This protocol creates a strong wakefulness signal, improving focus and mood.'
    },
    {
        id: 'rule_nsdr_afternoon',
        practiceId: 'nsdr',
        allowedGoals: ['energy', 'stress', 'sleep'],
        requiredTags: [],
        bonusTags: ['energy_afternoon_slump', 'stress_high', 'sleep_debt'],
        timeContext: ['afternoon'],
        basePriority: 85,
        explanation: 'A structured rest period to recover mental resources during the afternoon.',
        insight: 'Deep rest mimics restorative brain patterns, facilitating recovery.'
    },
    // Stress Rules
    {
        id: 'rule_phys_sigh_acute',
        practiceId: 'physiological_sigh',
        allowedGoals: ['stress', 'sleep', 'energy'],
        requiredTags: [],
        bonusTags: ['stress_high', 'anxiety_loops'],
        timeContext: ['any'],
        basePriority: 90,
        explanation: 'A fast mechanical way to engage relaxation.',
        insight: 'Specific breathing patterns can directly signal the nervous system to calm down.'
    },
    {
        id: 'rule_tech_sunset',
        practiceId: 'tech_sunset',
        allowedGoals: ['sleep', 'stress', 'energy'],
        requiredTags: [],
        bonusTags: ['sleep_onset_issue', 'stress_high'],
        timeContext: ['evening'],
        basePriority: 85,
        explanation: 'Reducing light input signals the brain that it is time to wind down.',
        insight: 'Evening light exposure is a primary disruptor of natural sleep onset.'
    },
    // Fat Loss Rules
    {
        id: 'rule_protein_breakfast',
        practiceId: 'protein_breakfast',
        allowedGoals: ['fat-loss', 'muscle', 'energy'],
        requiredTags: [],
        bonusTags: ['metabolic_unstable', 'satiety_issue'],
        timeContext: ['morning'],
        basePriority: 80,
        explanation: 'Starting the day with protein supports energy stability.',
        insight: 'Protein is satiating and requires energy to digest.'
    },
    // Longevity Rules
    {
        id: 'rule_zone2',
        practiceId: 'zone2_cardio',
        allowedGoals: ['longevity', 'fat-loss', 'energy', 'stress'],
        requiredTags: [],
        bonusTags: ['activity_sedentary', 'activity_moderate'],
        timeContext: ['morning', 'afternoon'],
        basePriority: 75,
        explanation: 'Building aerobic efficiency is foundational for long-term health.',
        insight: 'Consistent low-intensity training improves cardiovascular health.'
    }
];

export const LEARNING_SPOTLIGHTS: LearningSpotlight[] = [
    {
        id: 'circadian_biology',
        title: 'Circadian Basics',
        description: 'Understand how light and temperature control your body clock.',
        relatedCategories: ['Sleep', 'Energy']
    },
    {
        id: 'metabolic_flexibility',
        title: 'Metabolic Flexibility',
        description: 'Teaching your body to use fuel sources efficiently.',
        relatedCategories: ['Diet', 'Fat Loss', 'Longevity']
    },
    {
        id: 'autonomic_balance',
        title: 'Nervous System Balance',
        description: 'Balancing alertness and relaxation states.',
        relatedCategories: ['Stress', 'Mental', 'Recovery']
    }
];

export const REFLECTION_PROMPTS: ReflectionPrompt[] = [
    { id: 'ref_energy_morning', question: 'How did your energy levels feel immediately after waking today?', timeContext: ['morning'] },
    { id: 'ref_focus_afternoon', question: 'Did you experience a mid-afternoon energy dip today?', timeContext: ['afternoon'] },
    { id: 'ref_wind_down', question: 'Was it easy to disconnect from work thoughts this evening?', timeContext: ['evening'] },
    { id: 'ref_general', question: 'What was the biggest friction point in your routine today?', timeContext: ['any'] }
];
