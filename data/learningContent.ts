
import { LearningTopic, LearningArticle } from '../types';

export const LEARNING_TOPICS: Record<string, LearningTopic> = {
    'adenosine': {
        topicId: 'adenosine',
        topicName: 'What is Adenosine?',
        category: 'Sleep & Circadian',
        description: 'The "sleep pressure" molecule that builds up the longer you are awake.',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHY5pDfHcYyDYzGoqjkuNi4Fot5DZsk6oyLnpO0JSjwteXAhZ2BZE2rLYROUFsh90GL8qk5OTu95ljm4LHY0uf5LZ6LgUD_cJV5l4L50JwgL4L4W_v3kLYYj7eAalS4NmcfXgE2RzGCfyoNX_DRB1ACiCFL3Ezaylgpf6AXnBRcKTtN26orARo_aveKhfz_Qtv4uIOgXGNH4FcQlVqs-mmOAq7S01qwIX4JCQZQWIOQwjRtuG18u89Uu6Cu9bMuJD-zbW6JmXa6hi1',
        articleIds: ['bio_clock'],
        difficultyLevel: 'Beginner'
    },
    'dopamine': {
        topicId: 'dopamine',
        topicName: 'Dopamine Dynamics',
        category: 'Focus & Mind',
        description: 'The molecule of motivation, craving, and the pursuit of more.',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBi3vK9lXUCgPCFYxkIGl2DZanBsQ4rw0yc1xA7VmxM_gc5KRaZQ7Tvkp6ryJRJ6N7jdOgpWWU1ossQkcOn3WAOsTj7Kc-7eOt_ktvvow6lxsde-9PkWNTSAid-Cr5r5VC5OJevFLucckDtUMX9i8sQuAA43mbSqolPbH0dYNPHaD6Kf1YmaXCtdL9o2plAVckNfAEdED331zDVN7jvLrBzxkR9gU8TxWaPvOHZZ1fH-huuB22OM84fYxMJknKUWK7ZrVCv8dlNnRXi',
        articleIds: ['dopamine_stacking'],
        difficultyLevel: 'Intermediate'
    },
    'cortisol': {
        topicId: 'cortisol',
        topicName: 'Cortisol Awakening Response',
        category: 'Energy & Metabolism',
        description: 'The healthy spike in stress hormone needed to start your day.',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8Q32-iQHo9LFEOHMTGKrzJQ4nr0tP1GrlG4YFncF_fck1lzdLpqWZbhGX5WB6Z35LTjyNfr6NXh8RD35Akih7tDwDeXkYS6LxtI_7TkdQV2pP-EvC1Pk3RrD3fWpXzUPX9LyMtTewIsHKJLZe8YVnkEkTP57tDsIhUrgp8ixCE4XflBVa6lbJKwJeFhbaz4xpOoQ4B76LRJ6uoDZt3KEFIcR8o4BafvE1NIJrkPE6erhSLq1wBTLfJGrcfcI_XMuF8h8B-JOtbyDi',
        articleIds: ['cortisol_mastery'],
        difficultyLevel: 'Beginner'
    },
    'ultradian': {
        topicId: 'ultradian',
        topicName: '90min Cycles',
        category: 'Focus & Mind',
        description: 'Your brain operates in 90-minute focus cycles known as ultradian rhythms.',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANvuWB3oKr5LBeYZ4G3VyuHJpQJlgmgBPH7FWJeYImUhMiGOHJxodbqoKfiqnwbVQtPor6mAb-LR9xZo9ks304YvJrSz4iFobjDMuGwus9dZGN5Wof5LazEq1gSM8fNEjrgOkjKBtEkzFFRXv4PzARg6TJK-dj1dFxKDwXhzL__Joe-wk9clt08d2_k45DB_h0c8uZdttZoZasi7Zwh9unSUbfSKomc3XfkYZNbauJdXDzyDupWu2IsqG2XFp2v-Jveb23xaPzUFUm',
        articleIds: ['focus_window'],
        difficultyLevel: 'Intermediate'
    },
    'atp': {
        topicId: 'atp',
        topicName: 'ATP Production',
        category: 'Energy & Metabolism',
        description: 'The currency of energy in the body, produced by mitochondria.',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdz03wyHvYhZ8gjkBSa_NbH-xfjFn4IzxG16LgKeMPI75QdT8j221h9SaIBxahVAC6kJud7EC2VVxZS57JxIdCS-7sYXn6n5zIHMbj3i1_QMAQDfO-hpL_l-Xwlk4Rk6WyHQUlDSmn0jOOAXbhhtNih7ne1QHanRoUBWgo9O_GBle--B3EJchi3JUUsKhwWyE99eimsH4rGZ5ni1_1Uz9gZKOhMCQn6YYJIVGWpDxc5MYeBSc2Xzz4WDt05omerLwwge6gj1P2FH2y',
        articleIds: ['mitochondrial_density'],
        difficultyLevel: 'Advanced'
    },
    'autophagy': {
        topicId: 'autophagy',
        topicName: 'Autophagy Explained',
        category: 'Longevity',
        description: 'The body’s critical recycling process that clears out damaged cells.',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBletmzt5jLV7wbwXk1C8bCfX6qJI7Aa9sdiPVzZcWWinpgt4PQGwGeFZagNSLk3_0Z6Z9ZNTzbYoM5GNnzvkeeIwRw8cIo1dKgwkV0W5tpH6N7_tQP8DwRD6qSHXYVNuoIh8jfoXdOvUM6sYaQiAO_sczD87-3c_vBDspYf4gRrlpvA_dKMZZeyNXIJCiJzfWhSgSaL2ouHnP5JW7V4qhP7gefWq0QmtVxATbsFTvNdGutebIDetT55LIY1_5A8e4mQTxS-rvkUNm',
        articleIds: ['autophagy_guide'],
        difficultyLevel: 'Advanced'
    },
    'glucose': {
        topicId: 'glucose',
        topicName: 'The Glucose Spike',
        category: 'Energy & Metabolism',
        description: 'Why rapid rises in blood sugar lead to energy crashes later.',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGrR86ejF790y5X-F-_h4pDjXtLKjumiP5lrfsvcLG6-qmKx4ygO7I6rOEVCzmVs6UN7Pw7aleWbSZzGDVqgXI_Zr8djELbTCFgtF4DeNn393kRx4B-fCOAokh4yX10IrCJKIdgbb0WtaeS130QjDvlMmpT0ACjgdnbNUNTdP7KDHfXJDD_EFQmroHqanQt2nG7bpvEq48ta5zdQon30DGGMnGoV1Ksk9ujmGsUUz6rL2SZtQbdVIn9-QFDmnRuNLbTxRZSbm5lriu',
        articleIds: ['metabolic_flexibility'],
        difficultyLevel: 'Beginner'
    },
    'vo2max': {
        topicId: 'vo2max',
        topicName: 'VO2 Max & Heart Health',
        category: 'Longevity',
        description: 'The single strongest correlation with longer life expectancy.',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhnWXwdjVNiv0vhbR3pLIzAIUVdVJ3ZumtDRM5MNKL0jIaqqyuXthFgDKod2dFPfdC88M_z--VKBpjKLOS-81U-JPjTm-beLVmzKtnMkFXjYReEZaICLfZP5Dt64mqWba_Gaa73jsfRZieGl3y9rE5IUeqwIl-y_Qhf-khJgkrsSUZwHMoS2LqtfZ4SG0hSugcAWGroH9QhDoq2VDktIlSfhX4NGcowMPoTXAESFpK7IBWb17r6S7p1Vgz5cW70lvgMzdPEYUQgyOx',
        articleIds: ['cardio_protocols'],
        difficultyLevel: 'Intermediate'
    },
    'muscle_organ': {
        topicId: 'muscle_organ',
        topicName: 'Muscle as an Organ',
        category: 'Longevity',
        description: 'Skeletal muscle isn’t just for movement; it’s a secretory organ.',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCq7x7yQeQv_9O_5-pW7gq8v4Xz6mJ3nK2L5r9sT8oP6yU4I1V3F2G5H7E8J9K0M4N6Q3R2S1T5U8V7W9X0Y4Z3a2B1C6D5E4F3G2H1I0J9K8L7M6N5O4P3Q2R1S0T9U8V7W6X5Y4Z3A2B1C0D9E8F7G6H5I4J3K2L1M0N9O8P7Q6R5S4T3U2V1W0X9Y8Z7',
        articleIds: ['muscle_immunity'],
        difficultyLevel: 'Intermediate'
    },
    'neural_plasticity': {
        topicId: 'neural_plasticity',
        topicName: 'Neural Plasticity',
        category: 'Focus & Mind',
        description: 'The biological mechanism of learning and skill acquisition.',
        thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjVFEW4eYmd2ScfEz76GxmU3TEwF1p7FchaAe3y6V3_ie7DVzDwYmy8gmiZe8-VIIWWz_npKHgePXn5Yu9hXrT_Nlt3lA4NRqqO1IMMZmG_GpwlLCIs9i4gHs9S9oBS_PVzt9ff-qQUOKEiyUQLZnJPi4Qo3VmgepabAwi6rA13ZJ_UPg5SOTekibiG6uYzTIZ_NQiCuhM1eWusgM-YGVYiCz5ByVDU74UfUktrRb-5T5NErlyNLHQ7r1fGFlhTR1YrXNORd_fmz10',
        articleIds: ['plasticity_protocols'],
        difficultyLevel: 'Advanced'
    }
};

export const LEARNING_ARTICLES: Record<string, LearningArticle> = {
    'bio_clock': {
        articleId: 'bio_clock',
        title: 'The Biological Clock: Adenosine & Caffeine',
        topicId: 'adenosine',
        summary: 'A deep-dive analysis into the molecular mechanisms that govern your sleep pressure and the strategic use of alertness tools.',
        keyConcepts: [
            'Adenosine Accumulation',
            'Caffeine Receptor Blocking',
            'Circadian Alignment',
            'Sleep Inertia'
        ],
        recommendedProtocols: ['caffeine_delay', 'sunlight_viewing'],
        videoEmbed: 'https://www.youtube.com/embed/nm1TxQj9IsQ',
        estimatedReadTime: 8,
        difficultyLevel: 'Beginner',
        expertSource: 'Huberman Lab',
        thumbnail: 'https://images.unsplash.com/photo-1544776193-3e8443912171?w=800&q=80',
        contentBlocks: [
            {
                title: 'What is Adenosine?',
                body: 'Adenosine is a molecule that builds up in the brain the longer you are awake. It creates "sleep pressure"—the feeling of tiredness that increases throughout the day.'
            },
            {
                title: 'The Caffeine Trap',
                body: 'Caffeine does not remove adenosine; it simply blocks the receptors. When caffeine wears off, the accumulated adenosine floods the receptors, causing a "crash".'
            },
            {
                title: 'Strategic Timing',
                body: 'By delaying caffeine intake 90 minutes after waking, you allow your body to naturally clear residual adenosine from sleep, preventing the afternoon crash.'
            }
        ]
    },
    'dopamine_stacking': {
        articleId: 'dopamine_stacking',
        title: 'Dopamine Stacking & The Baseline',
        topicId: 'dopamine',
        summary: 'Understanding how layering high-dopamine activities can crash your baseline motivation.',
        keyConcepts: [
            'Tonic vs Phasic Dopamine',
            'Reward Prediction Error',
            'The Pleasure-Pain Balance'
        ],
        recommendedProtocols: ['cold_exposure'],
        videoEmbed: 'https://www.youtube.com/embed/p3JLaF_4Tz8',
        estimatedReadTime: 12,
        difficultyLevel: 'Intermediate',
        expertSource: 'Dr. Anna Lembke',
        thumbnail: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80',
        contentBlocks: [
            {
                title: 'The Baseline Concept',
                body: 'Your motivation isn’t determined by how much dopamine you have right now, but by how much you have relative to your recent past. This is your baseline.'
            },
            {
                title: 'The Crash',
                body: 'When you experience a huge spike in dopamine (e.g. phone + music + coffee), your body compensates by downregulating receptors. This drops your baseline below normal, leading to a lack of motivation.'
            }
        ]
    },
    'focus_window': {
        articleId: 'focus_window',
        title: 'The Ultradian Focus Window',
        topicId: 'ultradian',
        summary: 'Leveraging 90-minute biological cycles for peak cognitive output.',
        keyConcepts: ['Ultradian Rhythms', 'Neuroplasticity', 'Rest Breaks'],
        recommendedProtocols: ['nsdr'],
        estimatedReadTime: 6,
        difficultyLevel: 'Intermediate',
        expertSource: 'Ultradian Rhythm',
        thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
        contentBlocks: [
            {
                title: '90-Minute Cycles',
                body: 'Just as we sleep in 90-minute cycles, our brain focus operates in similar waves during the day.'
            }
        ]
    },
    'autophagy_guide': {
        articleId: 'autophagy_guide',
        title: 'Understanding Autophagy',
        topicId: 'autophagy',
        summary: 'How fasting and exercise trigger cellular cleanup mechanisms.',
        keyConcepts: ['mTOR pathway', 'Cellular senescence', 'Fasting windows'],
        recommendedProtocols: ['fasted_walk'],
        estimatedReadTime: 15,
        difficultyLevel: 'Advanced',
        expertSource: 'Dr. Rhonda Patrick',
        thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80',
        contentBlocks: [
            {
                title: 'Self-Eating',
                body: 'Autophagy literally means "self-eating". It is the body\'s way of cleaning out damaged cells in order to regenerate newer, healthier cells.'
            }
        ]
    },
    // Placeholders for other topics to prevent errors
    'cortisol_mastery': { articleId: 'cortisol_mastery', title: 'Mastering Cortisol', topicId: 'cortisol', summary: 'Cortisol is not just a stress hormone.', keyConcepts: [], recommendedProtocols: ['sunlight_viewing'], estimatedReadTime: 5, difficultyLevel: 'Beginner', contentBlocks: [], expertSource: 'Huberman Lab', thumbnail: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80' },
    'mitochondrial_density': { articleId: 'mitochondrial_density', title: 'Boosting Mitochondria', topicId: 'atp', summary: 'Building a bigger engine.', keyConcepts: [], recommendedProtocols: ['zone2_cardio'], estimatedReadTime: 10, difficultyLevel: 'Advanced', contentBlocks: [], expertSource: 'Dr. Peter Attia', thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80' },
    'metabolic_flexibility': { articleId: 'metabolic_flexibility', title: 'Metabolic Flexibility', topicId: 'glucose', summary: 'Switching fuel sources efficiently.', keyConcepts: [], recommendedProtocols: ['fasted_walk', 'protein_breakfast'], estimatedReadTime: 7, difficultyLevel: 'Beginner', contentBlocks: [], expertSource: 'Dr. Casey Means', thumbnail: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80' },
    'cardio_protocols': { articleId: 'cardio_protocols', title: 'Zone 2 Explained', topicId: 'vo2max', summary: 'The foundation of aerobic health.', keyConcepts: [], recommendedProtocols: ['zone2_cardio'], estimatedReadTime: 8, difficultyLevel: 'Intermediate', contentBlocks: [], expertSource: 'Dr. Peter Attia', thumbnail: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=800&q=80' },
    'muscle_immunity': { articleId: 'muscle_immunity', title: 'Muscle & Immunity', topicId: 'muscle_organ', summary: 'How muscle tissue signals the immune system.', keyConcepts: [], recommendedProtocols: ['protein_breakfast'], estimatedReadTime: 9, difficultyLevel: 'Intermediate', contentBlocks: [], expertSource: 'Dr. Gabrielle Lyon', thumbnail: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80' },
    'plasticity_protocols': { articleId: 'plasticity_protocols', title: 'Triggering Plasticity', topicId: 'neural_plasticity', summary: 'Rewiring the brain.', keyConcepts: [], recommendedProtocols: ['nsdr'], estimatedReadTime: 11, difficultyLevel: 'Advanced', contentBlocks: [], expertSource: 'Dr. Andrew Huberman', thumbnail: 'https://images.unsplash.com/photo-1555431189-0fabf2667795?w=800&q=80' },
};
