
import { 
    UserLifeState, 
    BehavioralSafetyState, 
    EvolutionData, 
    MomentumState,
    DomainState,
    LifeModelPriority,
    GuidanceItem,
    DailyMetric
} from '../types';

export class CrossDomainLifeEngine {

    static initialize(): UserLifeState {
        return {
            sleepState: 'STABLE',
            stressState: 'STABLE',
            energyState: 'STABLE',
            recoveryState: 'STABLE',
            capacityScore: 80,
            currentPriority: 'PERFORMANCE_OPTIMIZATION',
            lastUpdated: new Date().toISOString()
        };
    }

    /**
     * Master Aggregator: Computes the holistic life state
     */
    static calculateLifeState(
        evolution: EvolutionData,
        momentum: MomentumState,
        safety: BehavioralSafetyState,
        latestMetric: DailyMetric | undefined
    ): UserLifeState {
        
        // 1. Calculate Domain States
        const sleepState = this.evaluateDomain('sleep', evolution, latestMetric);
        const stressState = this.evaluateDomain('stress', evolution, latestMetric);
        const energyState = this.evaluateDomain('energy', evolution, latestMetric);
        
        // Recovery State is compound: Stress + Sleep
        let recoveryState: DomainState = 'STABLE';
        if (stressState === 'DEFICIT' || sleepState === 'DEFICIT') recoveryState = 'DEFICIT';
        else if (stressState === 'STRAINED' || sleepState === 'STRAINED') recoveryState = 'STRAINED';
        else if (safety.recoveryPriorityMode) recoveryState = 'DEFICIT'; // Forced overrides

        // 2. Calculate Behavioral Capacity Score (0-100)
        const capacityScore = this.calculateCapacity(sleepState, stressState, energyState, momentum.status);

        // 3. Determine Cross-Domain Priority
        const currentPriority = this.determinePriority(capacityScore, sleepState, stressState, energyState, recoveryState);

        return {
            sleepState,
            stressState,
            energyState,
            recoveryState,
            capacityScore,
            currentPriority,
            lastUpdated: new Date().toISOString()
        };
    }

    /**
     * Resolve Conflicts & Re-Rank Guidance Candidates
     * This acts as the "Traffic Controller" for recommendations.
     */
    static resolveConflicts(
        candidates: { practice: any, score: number, triggerType: string }[],
        lifeState: UserLifeState
    ): { practice: any, score: number, triggerType: string }[] {
        
        let resolved = candidates.map(c => ({ ...c })); // Shallow copy

        // Rule 1: Capacity Limiter
        // If capacity is low, heavily penalize HARD protocols unless they are critical recovery
        if (lifeState.capacityScore < 40) {
            resolved.forEach(c => {
                if (c.practice.difficulty === 'Hard' && c.triggerType !== 'recovery') {
                    c.score -= 500; // Effectively block
                }
            });
        }

        // Rule 2: Priority Boosting
        // Boost items matching the active priority
        switch (lifeState.currentPriority) {
            case 'SLEEP_PROTECTION':
                resolved.forEach(c => {
                    if (c.practice.category === 'Sleep' || c.practice.category === 'Environment') c.score += 50;
                    // Conflict: High intensity movement in evening
                    if (c.practice.category === 'Movement' && c.practice.difficulty === 'Hard') c.score -= 100;
                });
                break;
            
            case 'STRESS_REGULATION':
                resolved.forEach(c => {
                    if (c.practice.category === 'Mental' || c.triggerType === 'recovery') c.score += 60;
                    if (c.practice.difficulty === 'Hard') c.score -= 30;
                });
                break;

            case 'RECOVERY_STABILIZATION':
                resolved.forEach(c => {
                    if (c.triggerType === 'recovery') c.score += 100; // Max priority
                    if (c.triggerType === 'schedule' && c.practice.difficulty !== 'Easy') c.score -= 50;
                });
                break;

            case 'ENERGY_RESTORATION':
                resolved.forEach(c => {
                    if (c.practice.category === 'Recovery' || c.practice.category === 'Sleep') c.score += 40;
                });
                break;
                
            case 'HABIT_EXPANSION':
                // Boost new/exploratory items slightly
                resolved.forEach(c => {
                    if (c.triggerType === 'schedule') c.score += 10;
                });
                break;
        }

        return resolved;
    }

    // --- Internal Logic ---

    private static evaluateDomain(
        domain: 'sleep' | 'stress' | 'energy',
        evolution: EvolutionData,
        metric: DailyMetric | undefined
    ): DomainState {
        // Metric check (Instant state)
        if (metric) {
            if (domain === 'stress' && metric.stressLevel >= 4) return 'DEFICIT';
            if (domain === 'sleep' && metric.sleepQuality <= 2) return 'DEFICIT';
            if (domain === 'energy' && metric.energyLevel <= 2) return 'DEFICIT';
            
            if (domain === 'stress' && metric.stressLevel === 3) return 'STRAINED';
            if (domain === 'sleep' && metric.sleepQuality === 3) return 'STRAINED';
            if (domain === 'energy' && metric.energyLevel === 3) return 'STRAINED';
        }

        // Trajectory check (Longitudinal state)
        const trend = evolution.trajectory[domain]; // improving, stable, declining
        
        if (trend === 'declining') return 'STRAINED';
        if (trend === 'improving') return 'OPTIMIZED';
        
        return 'STABLE';
    }

    private static calculateCapacity(
        sleep: DomainState,
        stress: DomainState,
        energy: DomainState,
        momentumStatus: string
    ): number {
        let score = 100; // Max capacity

        // Deductions based on domain states
        const deductionMap: Record<DomainState, number> = {
            'OPTIMIZED': 0,
            'STABLE': 0,
            'STRAINED': 15,
            'DEFICIT': 30
        };

        score -= deductionMap[sleep];
        score -= deductionMap[stress];
        score -= deductionMap[energy];

        // Momentum Influence
        if (momentumStatus === 'at-risk') score -= 20;
        if (momentumStatus === 'recovery') score -= 10;
        if (momentumStatus === 'rising') score += 10;

        return Math.max(0, Math.min(100, score));
    }

    private static determinePriority(
        capacity: number,
        sleep: DomainState,
        stress: DomainState,
        energy: DomainState,
        recovery: DomainState
    ): LifeModelPriority {
        
        // Critical Logic Tree
        
        // 1. Safety First (Capacity Critical)
        if (capacity < 30) return 'RECOVERY_STABILIZATION';

        // 2. Domain Crises
        if (stress === 'DEFICIT') return 'STRESS_REGULATION';
        if (sleep === 'DEFICIT') return 'SLEEP_PROTECTION';
        if (energy === 'DEFICIT') return 'ENERGY_RESTORATION';

        // 3. Strained States
        if (stress === 'STRAINED') return 'STRESS_REGULATION';
        if (sleep === 'STRAINED') return 'SLEEP_PROTECTION';

        // 4. Growth vs Maintenance
        if (capacity > 80 && recovery === 'OPTIMIZED') return 'PERFORMANCE_OPTIMIZATION';
        if (capacity > 60) return 'HABIT_EXPANSION';

        // Default
        return 'RECOVERY_STABILIZATION';
    }
}
