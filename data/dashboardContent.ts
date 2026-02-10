
export interface DashboardContent {
    themeColor: string;
    hero: {
        title: string;
        description: string;
        image: string;
        tag: string;
        icon: string;
    };
    why: {
        title: string;
        quote: string;
        description: string;
        icon: string;
    };
    actions: {
        title: string;
        description: string;
        tag: string;
        expert: string;
        icon: string;
        bgImage: string;
        why: string;
        whyContext: string;
        whyIcon: string;
    }[];
    hydration: {
        title: string;
        description: string;
    };
    quote: string;
}

export const dashboardBundles: Record<string, DashboardContent> = {
    sleep: {
        themeColor: "indigo",
        hero: {
            title: "Circadian Rhythm",
            description: "Aligning your body clock helps sleep quality and energy levels throughout the day. A consistent rhythm builds resilience.",
            image: "https://images.unsplash.com/photo-1531353826977-0941b4779a1c?w=800&q=80",
            tag: "Today's Focus",
            icon: "wb_twilight"
        },
        why: {
            title: "Why This Matters Today",
            quote: "It helps your body understand when it’s daytime and when it’s time to wind down.",
            description: "Small adjustments to your morning light exposure signal every cell in your body to prepare for deep rest tonight.",
            icon: "light_mode"
        },
        actions: [
            {
                title: "View Morning Sunlight",
                description: "Try to get 5-10 mins of sky exposure within an hour of waking. This sets your cortisol peak for the day.",
                tag: "Routine",
                expert: "Huberman Lab",
                icon: "wb_sunny",
                bgImage: "https://images.unsplash.com/photo-1506459225024-1428097a7e18?w=800&q=80",
                why: "Direct sunlight triggers specialized neurons in the eye (ipRGCs) that signal the brain's master clock. This sets a timer for sleep hormone (melatonin) release ~16 hours later.",
                whyContext: "Selected because you struggle with afternoon fatigue.",
                whyIcon: "psychology_alt"
            },
            {
                title: "Delay Caffeine Intake",
                description: "Wait 90 minutes after waking before your first cup to allow adenosine to clear naturally.",
                tag: "Diet",
                expert: "Matthew Walker",
                icon: "local_cafe",
                bgImage: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&q=80",
                why: "Caffeine blocks adenosine receptors. If you drink it immediately, the built-up adenosine doesn't clear, leading to a harder crash later.",
                whyContext: "Selected based on your caffeine habits.",
                whyIcon: "alt_route"
            }
        ],
        hydration: {
            title: "Hydration Check",
            description: "Have you had a glass of water with a pinch of sea salt? Essential for electrolyte balance after sleep."
        },
        quote: "Consistency beats intensity. Small steps today lead to deep rest tonight."
    },
    energy: {
        themeColor: "amber",
        hero: {
            title: "Ultradian Cycles",
            description: "Work in 90-minute focused blocks followed by 20 minutes of rest to match your brain's natural rhythm.",
            image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800&q=80",
            tag: "Energy Management",
            icon: "bolt"
        },
        why: {
            title: "Why This Matters Today",
            quote: "Energy is not a flat line. It is a wave.",
            description: "Fighting against your natural energy dips leads to burnout. Riding the wave maximizes output.",
            icon: "waves"
        },
        actions: [
            {
                title: "Morning Cold Exposure",
                description: "30-60 seconds of cold water at the end of your shower to spike adrenaline and dopamine.",
                tag: "Activation",
                expert: "Huberman Lab",
                icon: "ac_unit",
                bgImage: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&q=80",
                why: "Cold exposure triggers a massive release of norepinephrine, sharpening focus and alertness for hours.",
                whyContext: "Selected for your goal of higher energy.",
                whyIcon: "science"
            },
            {
                title: "NSDR / Yoga Nidra",
                description: "A 10-minute non-sleep deep rest session to reset your nervous system in the afternoon.",
                tag: "Rest",
                expert: "Google / Sundar Pichai",
                icon: "self_improvement",
                bgImage: "https://images.unsplash.com/photo-1544367563-12123d895029?w=800&q=80",
                why: "NSDR replenishes dopamine reserves and reduces cortisol, giving you a 'second wind' without caffeine.",
                whyContext: "Selected to combat your 2PM slump.",
                whyIcon: "battery_charging_full"
            }
        ],
        hydration: {
            title: "Electrolyte Check",
            description: "Fatigue is often dehydration in disguise. Have you had water with sodium today?"
        },
        quote: "You don't need more time. You need more focused energy."
    },
    'fat-loss': {
        themeColor: "emerald",
        hero: {
            title: "Metabolic Flexibility",
            description: "Teaching your body to switch efficiently between burning sugar and burning fat.",
            image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
            tag: "Metabolism",
            icon: "local_fire_department"
        },
        why: {
            title: "Why This Matters Today",
            quote: "Insulin control is the master switch for fat loss.",
            description: "Keeping insulin low for periods allows your body to access stored energy (fat) for fuel.",
            icon: "monitor_heart"
        },
        actions: [
            {
                title: "Fasted Morning Walk",
                description: "20-30 minutes of low intensity walking before your first meal.",
                tag: "Movement",
                expert: "Peter Attia",
                icon: "directions_walk",
                bgImage: "https://images.unsplash.com/photo-1496337589254-7e19d01cec44?w=800&q=80",
                why: "Low intensity movement in a fasted state preferentially burns fat as fuel and improves insulin sensitivity.",
                whyContext: "Selected based on your activity level.",
                whyIcon: "trending_down"
            },
            {
                title: "Protein-First Breakfast",
                description: "Ensure your first meal contains at least 30g of high-quality protein.",
                tag: "Nutrition",
                expert: "Dr. Gabrielle Lyon",
                icon: "egg_alt",
                bgImage: "https://images.unsplash.com/photo-1525351484163-7529414395d8?w=800&q=80",
                why: "Protein increases satiety and has a higher thermic effect than carbs or fat, boosting metabolic rate.",
                whyContext: "Selected for your nutrition focus.",
                whyIcon: "restaurant"
            }
        ],
        hydration: {
            title: "Water Before Food",
            description: "Drink a large glass of water 15 minutes before your meal to improve satiety signals."
        },
        quote: "You can't out-train a diet that spikes your insulin all day."
    },
    muscle: {
        themeColor: "slate",
        hero: {
            title: "Protein Synthesis",
            description: "Maximizing the body's ability to repair and build new muscle tissue through timing and stimulus.",
            image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
            tag: "Hypertrophy",
            icon: "fitness_center"
        },
        why: {
            title: "Why This Matters Today",
            quote: "Muscle is the organ of longevity.",
            description: "Consistent mechanical tension signal combined with adequate nutrients drives growth.",
            icon: "architecture"
        },
        actions: [
            {
                title: "Progressive Overload",
                description: "Ensure today's session is slightly more challenging than last week's (reps, weight, or form).",
                tag: "Training",
                expert: "Dr. Andy Galpin",
                icon: "weight",
                bgImage: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80",
                why: "Muscle only adapts if the stimulus is sufficient to disrupt homeostasis. You must demand more to get more.",
                whyContext: "Key for your goal of building muscle.",
                whyIcon: "trending_up"
            },
            {
                title: "Post-Workout Nutrition",
                description: "Consume 30-40g of protein within 2 hours of training.",
                tag: "Nutrition",
                expert: "Layne Norton",
                icon: "nutrition",
                bgImage: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800&q=80",
                why: "Your muscles are primed to absorb amino acids after training. This window optimizes recovery.",
                whyContext: "Selected based on your protein intake.",
                whyIcon: "bolt"
            }
        ],
        hydration: {
            title: "Hydration for Performance",
            description: "Even 2% dehydration reduces strength output. Drink water consistently."
        },
        quote: "Strength is a skill. Practice it daily."
    },
    stress: {
        themeColor: "teal",
        hero: {
            title: "Autonomic Balance",
            description: "Shifting from the 'fight or flight' sympathetic state to the 'rest and digest' parasympathetic state.",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
            tag: "Mental Health",
            icon: "spa"
        },
        why: {
            title: "Why This Matters Today",
            quote: "Stress is not the enemy. Chronic stress is.",
            description: "Your body handles acute stress well. We need to manually turn off the stress response when the threat is gone.",
            icon: "psychology"
        },
        actions: [
            {
                title: "Physiological Sigh",
                description: "Double inhale through the nose, long exhale through the mouth. Repeat 3-5 times.",
                tag: "Breathwork",
                expert: "Andrew Huberman",
                icon: "air",
                bgImage: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
                why: "This specific breathing pattern offloads CO2 from the lungs and directly calms the nervous system via the vagus nerve.",
                whyContext: "Selected for your goal of stress reduction.",
                whyIcon: "lungs"
            },
            {
                title: "Digital Sunset",
                description: "Turn off work notifications and bright screens 1 hour before sleep.",
                tag: "Environment",
                expert: "Dr. Satchin Panda",
                icon: "phone_disabled",
                bgImage: "https://images.unsplash.com/photo-1517137879134-48acf67b972d?w=800&q=80",
                why: "Constant digital input keeps the brain in a high-alert beta wave state. Disconnecting allows alpha waves (calm focus) to return.",
                whyContext: "Selected based on your lifestyle.",
                whyIcon: "wifi_off"
            }
        ],
        hydration: {
            title: "Warm Fluid Intake",
            description: "Herbal tea or warm water can have a soothing effect on the gut-brain axis."
        },
        quote: "Peace is not the absence of chaos, but the ability to remain calm within it."
    },
    longevity: {
        themeColor: "blue",
        hero: {
            title: "Healthspan Architecture",
            description: "Investing in the marginal gains that compound over decades to keep you functional and vital.",
            image: "https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=800&q=80",
            tag: "Future You",
            icon: "hourglass_top"
        },
        why: {
            title: "Why This Matters Today",
            quote: "Do something today that your future self will thank you for.",
            description: "Longevity is not about living forever, it's about dying young as late as possible.",
            icon: "health_and_safety"
        },
        actions: [
            {
                title: "Zone 2 Cardio",
                description: "30-45 minutes of steady state cardio where you can hold a conversation.",
                tag: "Mitochondria",
                expert: "Peter Attia",
                icon: "monitor_heart",
                bgImage: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80",
                why: "Zone 2 training improves mitochondrial efficiency and flexibility, the engine of your cellular health.",
                whyContext: "Selected for your longevity focus.",
                whyIcon: "biotech"
            },
            {
                title: "Grip Strength Hang",
                description: "Dead hang from a bar for as long as possible (aim for 1-2 mins).",
                tag: "Strength",
                expert: "Dr. Andy Galpin",
                icon: "back_hand",
                bgImage: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
                why: "Grip strength is one of the strongest correlates to overall longevity and functional independence in later life.",
                whyContext: "Selected for physical resilience.",
                whyIcon: "fitness_center"
            }
        ],
        hydration: {
            title: "Filtered Water",
            description: "Prioritize clean, filtered water today to reduce cumulative toxin load."
        },
        quote: "The best time to plant a tree was 20 years ago. The second best time is now."
    }
};
