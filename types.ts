
export interface DiagnosticProfile {
  goal: string | null;
  baselineDifficultyLevel: 'beginner' | 'intermediate' | 'advanced' | null;
  primaryChallenges: string[];
  lifestyleConstraints: string[];
  energyPattern: string | null;
  sleepPattern: string | null;
  stressLoad: 'low' | 'medium' | 'high' | null;
  activityLevel: 'sedentary' | 'moderate' | 'active' | null;
  recoveryCapacity: 'low' | 'moderate' | 'high' | null;
  adherenceConfidence: 'low' | 'medium' | 'high' | null;
}

export interface PracticeLogEntry {
  id: string;
  practiceId: string;
  date: string; // ISO string
  status: 'started' | 'completed' | 'skipped';
  reflection?: 'calm' | 'neutral' | 'helpful' | 'difficult';
  note?: string;
}

export interface UserHistory {
  practiceLog: PracticeLogEntry[];
}

export interface ProtocolStats {
  completionsCount: number;
  skippedCount: number; // Explicit skips via UI
  lastCompletedDate: string | null;
  lastShownDate: string | null;
  ignoredCount: number; // Shown but not acted upon
}

export interface DailyMetric {
  date: string; // YYYY-MM-DD
  sleepQuality: number; // 1-5
  energyLevel: number; // 1-5
  stressLevel: number; // 1-5 (1=low stress, 5=high stress)
  focusLevel: number; // 1-5
  mood: number; // 1-5
  frictionBlocks?: string[]; // e.g., ['Morning', 'Evening']
  frictionTags?: string[]; // e.g., ['Low energy', 'Time pressure']
}

export type EvolutionState = 'calibrating' | 'progressing' | 'plateau' | 'struggling' | 'momentum';

export interface Trajectory {
  sleep: 'improving' | 'stable' | 'declining';
  energy: 'improving' | 'stable' | 'declining';
  stress: 'improving' | 'stable' | 'declining'; // improving means LOWER stress
  focus: 'improving' | 'stable' | 'declining';
  consistency: 'improving' | 'stable' | 'declining';
}

export interface EvolutionData {
  currentState: EvolutionState;
  stateStartDate: string; // ISO Date
  metricsLog: DailyMetric[];
  trajectory: Trajectory;
}

// --- LEARNING LIBRARY TYPES ---

export interface LearningTopic {
    topicId: string;
    topicName: string;
    category: 'Sleep & Circadian' | 'Energy & Metabolism' | 'Focus & Mind' | 'Longevity' | 'Stress & Recovery';
    description: string;
    thumbnail: string;
    articleIds: string[];
    difficultyLevel: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface LearningArticle {
    articleId: string;
    title: string;
    topicId: string;
    summary: string;
    keyConcepts: string[];
    recommendedProtocols: string[]; // Protocol IDs
    videoEmbed?: string; // YouTube ID or similar
    estimatedReadTime: number; // minutes
    difficultyLevel: 'Beginner' | 'Intermediate' | 'Advanced';
    contentBlocks: { title: string, body: string }[];
    expertSource?: string;
    thumbnail?: string;
}

export interface UserLearningState {
    savedArticles: string[]; // IDs
    readArticles: string[]; // IDs
    categoryInterestScores: Record<string, number>;
}

// --- USER STATE GRAPH TYPES ---

export type StateCategory = 'sleep' | 'stress' | 'energy' | 'metabolism' | 'focus' | 'activity' | 'adherence';

export interface StateNode {
  nodeId: string;
  category: StateCategory;
  metricName: string;
  baselineValue: number; // Long-term weighted average (0-100)
  currentTrend: 'improving' | 'stable' | 'declining' | 'volatile';
  confidenceScore: number; // 0-100, based on data density
  lastUpdated: string; // ISO Date
  dataPoints: number[]; // Rolling window of recent raw values
}

export interface StateEdge {
  edgeId: string;
  sourceNode: string;
  targetNode: string;
  influenceType: 'positive' | 'negative' | 'neutral';
  influenceStrength: number; // 1-10
}

export interface UserStateGraph {
  nodes: Record<string, StateNode>;
  lastComputeDate: string;
}

export interface GraphProfile {
  dominantPatterns: string[];
  improvementAreas: string[];
  stableStrengths: string[];
  longTermBias: Record<string, number>; // protocolId -> weight adjustment
}

// --- TIMING ENGINE TYPES ---

export type CircadianPhase = 'morning' | 'midday' | 'dip' | 'evening';

export interface TimingRule {
    protocolId: string;
    preferredPhase: CircadianPhase[];
    hardConstraint?: CircadianPhase; // If set, MUST be this phase
    durationWindowMin: number; // e.g., 0 mins from wake
    durationWindowMax: number; // e.g., 180 mins from wake
    isReactive: boolean; // If true, triggered by signal rather than time
}

export interface InterventionSuggestion {
    protocolId: string;
    recommendedPhase: CircadianPhase;
    timingScore: number;
    urgency: 'low' | 'medium' | 'high';
    justification: string;
    triggerType: 'schedule' | 'friction' | 'recovery' | 'preventive';
}

// --- MOMENTUM ENGINE TYPES ---

export type MomentumStatus = 'rising' | 'stable' | 'slowing' | 'at-risk' | 'recovery';

export interface ProtocolStreak {
    protocolId: string;
    currentStreak: number;
    longestStreak: number;
    lastCompletedDate: string | null;
    lapseCount: number;
}

export interface MomentumState {
    status: MomentumStatus;
    score: number; // 0-100
    streaks: Record<string, ProtocolStreak>; // protocolId -> streak data
    recentAdherenceRates: number[]; // Last 7 days daily completion rates (0.0 - 1.0)
    lastUpdated: string;
}

// --- PREDICTION ENGINE TYPES ---

export type FrictionRiskLevel = 'LOW' | 'MODERATE' | 'HIGH';

export interface PredictionSnapshot {
    timestamp: string;
    frictionScore: number; // 0-100
    riskLevel: FrictionRiskLevel;
    predictedFrictionWindow: CircadianPhase | null; // e.g. 'dip'
    predictedBehaviorDrop: boolean; // true if drop expected
    contributingFactors: string[];
}

export interface UserPredictionState {
    latestPrediction: PredictionSnapshot;
    history: PredictionSnapshot[]; // Rolling history of predictions
}

// --- COGNITIVE LOAD ENGINE TYPES ---

export type CognitiveLoadLevel = 'LOW' | 'MODERATE' | 'HIGH' | 'OVERLOAD';

export interface UserCognitiveState {
    loadScore: number; // 0-100
    loadLevel: CognitiveLoadLevel;
    timestamp: string;
    activeSuppression: boolean; // True if engine is currently filtering items
    stabilityMode: boolean; // True if in OVERLOAD state
}

// --- HABIT DRIFT ENGINE TYPES ---

export type DriftLevel = 'STABLE' | 'EARLY_DRIFT' | 'MODERATE_DRIFT' | 'SEVERE_DRIFT';

export interface HabitBaseline {
    protocolId: string;
    baselineFrequency: number; // estimated completions per week based on history
    rolling14DayRate: number; // 0.0 - 1.0 (daily completion rate)
    rolling30DayRate: number; // 0.0 - 1.0
    lastCompletionDate: string | null;
    daysSinceLast: number;
}

export interface HabitDriftState {
    protocolId: string;
    driftLevel: DriftLevel;
    driftScore: number; // 0-100 (Higher is worse drift)
    detectionTimestamp: string;
}

export interface UserDriftState {
    baselines: Record<string, HabitBaseline>;
    drifts: Record<string, HabitDriftState>;
    lastComputeDate: string;
}

// --- LIFE RHYTHM ENGINE TYPES ---

export type LifePhase = 'EXPANSION' | 'MAINTENANCE' | 'RECOVERY' | 'TRANSITION';

export interface LifeRhythmPattern {
    patternType: 'WEEKEND_DROP' | 'MONTHLY_SLUMP' | 'SEASONAL_LOW' | 'STABLE_RHYTHM';
    patternStrength: number; // 0-100
    confidenceScore: number; // 0-100
    detectedAt: string;
}

export interface LifeRhythmState {
    currentPhase: LifePhase;
    phaseConfidence: number; // 0-100
    activePatterns: LifeRhythmPattern[];
    weekdayAdherence: number; // 0-1.0
    weekendAdherence: number; // 0-1.0
    lastUpdateDate: string;
}

// --- SAFETY & ETHICS TYPES ---

export interface SafetyValidationLog {
    timestamp: string;
    actionType: 'BLOCKED' | 'MODIFIED' | 'PASSED';
    reason: string;
    originalProtocolId?: string;
    ruleApplied: string;
}

export interface BehavioralSafetyState {
    interventionTimestamps: string[]; // Rolling 24h
    blockedCount: number;
    recoveryPriorityMode: boolean;
    lastSafetyCheck: string;
    safetyLogs: SafetyValidationLog[]; // History of interventions
}

// --- CROSS-DOMAIN LIFE MODEL TYPES ---

export type DomainState = 'OPTIMIZED' | 'STABLE' | 'STRAINED' | 'DEFICIT';
export type LifeModelPriority = 'RECOVERY_STABILIZATION' | 'SLEEP_PROTECTION' | 'STRESS_REGULATION' | 'ENERGY_RESTORATION' | 'PERFORMANCE_OPTIMIZATION' | 'HABIT_EXPANSION';

export interface UserLifeState {
    sleepState: DomainState;
    stressState: DomainState;
    energyState: DomainState;
    recoveryState: DomainState;
    capacityScore: number; // 0-100
    currentPriority: LifeModelPriority;
    lastUpdated: string;
}

// --- LIFE TRAJECTORY OPTIMIZATION TYPES ---

export type TrendDirection = 'RAPID_IMPROVEMENT' | 'SLOW_IMPROVEMENT' | 'STABLE' | 'SLOW_DECLINE' | 'RAPID_DECLINE';
export type PlanningHorizon = 'DAILY_STABILIZATION' | 'WEEKLY_PLANNING' | 'LONG_TERM_OPTIMIZATION';

export interface BehavioralTrajectory {
    sleepTrend: TrendDirection;
    stressTrend: TrendDirection;
    energyTrend: TrendDirection;
    adherenceTrend: TrendDirection;
    stabilityIndex: number; // 0-100
    lastComputed: string;
}

export interface OutcomeProjection {
    horizonDays: number; // 30, 90, 180
    adherenceProbability: number; // 0-100
    regressionRisk: 'LOW' | 'MODERATE' | 'HIGH';
    stabilizationProbability: number; // 0-100
    burnoutProbability: number; // 0-100
    performanceImprovementLikelihood: number; // 0-100
}

export interface StrategicRoadmap {
    habitsToIntroduce: string[]; // Protocol IDs
    habitsToStabilize: string[]; // Protocol IDs
    habitsToPause: string[]; // Protocol IDs
    habitsToReduce: string[]; // Protocol IDs
}

export interface LifeOptimizationScore {
    totalScore: number;
    stabilityFactor: number;
    adherenceFactor: number;
    recoveryBalance: number;
    capacityAlignment: number;
    behavioralResilience: number;
}

export interface TrajectoryOptimizationState {
    trajectory: BehavioralTrajectory;
    projections: OutcomeProjection[]; // [30, 90, 180]
    roadmap: StrategicRoadmap;
    planningHorizon: PlanningHorizon;
    optimizationScore: LifeOptimizationScore;
    preventiveMode: boolean; // True if instability detected
    lastUpdated: string;
}

// --- FOUNDER INTELLIGENCE & SYSTEM EVOLUTION TYPES (New) ---

export interface SystemPerformanceLog {
    ruleId: string;
    triggeredAt: string;
    outcome: 'completed' | 'skipped' | 'ignored';
    userStateBefore: {
        momentum: number;
        load: CognitiveLoadLevel;
    };
    userStateAfter?: {
        momentum: number;
        driftReduced: boolean;
    };
}

export interface RuleEffectivenessMetric {
    ruleId: string;
    triggerCount: number;
    acceptanceRate: number; // 0-1.0
    adherenceImpact: number; // Avg momentum delta (+/-)
    cognitiveCost: number; // Avg load level when triggered (1=Low, 4=Overload)
    category: 'HIGH_IMPACT' | 'STABILIZATION' | 'LOW_ENGAGEMENT' | 'OVERLOAD_RISK' | 'NEUTRAL';
}

export interface EvolutionRecommendation {
    id: string;
    ruleId: string;
    issueDetected: string;
    suggestion: string;
    confidence: number; // 0-100
    impactType: 'ADHERENCE' | 'SAFETY' | 'RETENTION';
}

export interface SystemEvolutionState {
    performanceLogs: SystemPerformanceLog[];
    ruleMetrics: Record<string, RuleEffectivenessMetric>;
    recommendations: EvolutionRecommendation[];
    lastAnalysis: string;
}

// --- KNOWLEDGE BASE TYPES ---

export interface PracticeStep {
    title: string;
    description: string;
}

export interface Practice {
    id: string;
    title: string;
    description: string;
    category: 'Sleep' | 'Diet' | 'Movement' | 'Recovery' | 'Mental' | 'Environment' | 'Longevity';
    icon: string;
    bgImage: string;
    durationMinutes: number;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    steps: PracticeStep[];
    whyItHelps: string;
    defaultAssignedGoals: string[]; 
}

export interface GuidanceRule {
    id: string;
    practiceId: string;
    allowedGoals: string[]; 
    requiredTags: string[]; 
    bonusTags: string[];    
    timeContext: ('morning' | 'afternoon' | 'evening' | 'any')[];
    basePriority: number;
    explanation: string; 
    insight: string;     
}

export interface LearningSpotlight {
    id: string;
    title: string;
    description: string;
    relatedCategories: string[];
}

export interface ReflectionPrompt {
    id: string;
    question: string;
    timeContext: ('morning' | 'afternoon' | 'evening' | 'any')[];
}

// --- GUIDANCE ENGINE TYPES ---

export interface GuidanceInput {
    goal: string | null;
    userName: string | null; 
    profile: DiagnosticProfile;
    timeOfDay: 'morning' | 'afternoon' | 'evening';
    history: UserHistory;
    activeProtocols: string[]; 
    protocolStats: Record<string, ProtocolStats>;
    evolutionState: EvolutionState;
    todaysMetrics?: DailyMetric; // Latest check-in data
    userStateGraph: UserStateGraph; 
    momentumState: MomentumState; 
    predictionState: UserPredictionState; 
    cognitiveLoadState: UserCognitiveState; 
    driftState: UserDriftState; 
    lifeRhythmState: LifeRhythmState; 
    safetyState: BehavioralSafetyState;
    lifeModelState: UserLifeState; 
    trajectoryState: TrajectoryOptimizationState; 
}

export interface GuidanceSelectionReason {
    protocolId: string;
    trigger: string;
    matchedSignals: string[];
    ruleId: string;
    behaviorModifierApplied: string[];
    confidenceLevel: 'low' | 'medium' | 'high';
    explanation: string;
    triggerType: 'schedule' | 'friction' | 'recovery' | 'preventive';
}

export interface GuidanceItem {
    ruleId: string;
    practice: Practice;
    score: number;
    explanation: string;
    insight: string;
    contextReason: string;
    status: 'pending' | 'completed' | 'skipped';
    selectionReason?: GuidanceSelectionReason;
}

export interface GuidanceStack {
    primary: GuidanceItem | null;
    secondary: GuidanceItem[];
    learningSpotlight: LearningSpotlight | null;
    reflectionPrompt: ReflectionPrompt | null;
    narrative: NarrativeOutput | null;
    stabilityMode: boolean; 
}

// --- NARRATIVE ENGINE TYPES ---

export type NarrativeTone = 'reinforcing' | 'neutral' | 'supportive' | 'encouraging';

export interface NarrativeOutput {
    headline: string;
    message: string;
    actionNote?: string;
    toneUsed: NarrativeTone;
}

// --- SIMULATION & CALIBRATION TYPES ---

export interface SyntheticUserProfile {
    id: string;
    archetype: 'HIGH_DISCIPLINE' | 'MODERATE' | 'IRREGULAR' | 'BURNOUT_PRONE';
    baseAdherence: number; // 0.0 - 1.0
    stressVariability: number; // 0.0 - 1.0 (Higher means frequent stress spikes)
    recoverySpeed: number; // 0.0 - 1.0 (Higher means faster return to adherence)
}

export interface SimulationDayLog {
    day: number;
    stressLoad: number;
    adherence: number; // 0 or 1
    engineOutput: {
        momentum: MomentumStatus;
        drift: DriftLevel;
        loadLevel: CognitiveLoadLevel;
        lifePhase: LifePhase;
        interventionType: string | null; // 'recovery', 'friction', etc.
    }
}

export interface SimulationResult {
    user: SyntheticUserProfile;
    timeline: SimulationDayLog[];
    metrics: {
        totalInterventions: number;
        interventionPressure: number; // Score of how "heavy" the app was
        driftDetectionCount: number;
        recoverySuccessRate: number; // How often did adherence return after intervention?
    }
}

// --- INSIGHT ENGINE TYPES ---

export interface Insight {
    id: string;
    type: 'consistency' | 'pattern' | 'friction' | 'recovery';
    title: string;
    description: string;
    actionable: string;
    priority: number; // Higher is more important
}

export interface WeeklyReflection {
    startDate: string;
    endDate: string;
    consistencyScore: number; // 0-100
    topInsight: Insight;
    secondaryInsights: Insight[];
    reinforcementMessage: string;
    trends: {
        sleep: 'up' | 'flat' | 'down';
        energy: 'up' | 'flat' | 'down';
        stress: 'up' | 'flat' | 'down';
    };
}

// -----------------------------

export interface AppState {
  userName: string | null;
  firstVisitCompleted: boolean;
  hasImportedData: boolean;
  onboarding: {
    selectedGoal: string | null;
    calibrationStarted: boolean;
    calibrationData: Record<string, any>;
    diagnosticProfile: DiagnosticProfile;
  };
  history: UserHistory;
  activeProtocols: string[]; // List of Practice IDs added to My Plan
  protocolStats: Record<string, ProtocolStats>;
  evolution: EvolutionData; // Personal State Evolution Model
  userStateGraph: UserStateGraph; // The Persistent Memory Graph
  momentum: MomentumState; // Behavioral Momentum Engine
  prediction: UserPredictionState; // Predictive Behavioral Engine
  cognitiveLoad: UserCognitiveState; // Cognitive Load Regulation Engine
  drift: UserDriftState; // Habit Drift Detection Engine
  lifeRhythm: LifeRhythmState; // Life Rhythm Modeling Engine
  safety: BehavioralSafetyState; // Behavioral Safety & Ethical Guardrails
  lifeModel: UserLifeState; // Cross-Domain Life Modeling
  trajectoryOptimization: TrajectoryOptimizationState; // Life Trajectory Optimization Engine
  systemEvolution: SystemEvolutionState; // Founder Intelligence Engine
  learningState: UserLearningState; // Learning Library State
  geminiNarrative: string | null; // Generated narrative
}

export interface AppContextType extends AppState {
  setUserName: (name: string) => void;
  setFirstVisitCompleted: (completed: boolean) => void;
  importData: () => Promise<boolean>;
  resetState: () => void;
  updateOnboarding: (data: Partial<AppState['onboarding']>) => void;
  saveCalibrationData: (goal: string, data: any) => void;
  logPractice: (entry: Omit<PracticeLogEntry, 'id' | 'date'>) => void;
  logDailyMetric: (metric: Omit<DailyMetric, 'date'>) => void;
  toggleProtocol: (id: string) => void;
  isProtocolActive: (id: string) => boolean;
  recordImpressions: (practiceIds: string[]) => void;
  recordSafetyLog: (log: SafetyValidationLog) => void; 
  logSystemEvent: (ruleId: string, outcome: 'completed' | 'skipped' | 'ignored') => void;
  // Learning Actions
  bookmarkArticle: (articleId: string) => void;
  markArticleAsRead: (articleId: string, category: string) => void;
  setGeminiNarrative: (text: string | null) => void;
}
