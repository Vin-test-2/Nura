
import { UserStateGraph, StateNode, DailyMetric, PracticeLogEntry, GraphProfile } from '../types';
import { INITIAL_NODES, GRAPH_EDGES } from '../data/userStateGraphData';

const MAX_HISTORY_WINDOW = 30; // Days to keep in raw data points for trend calc
const DECAY_DAYS = 45;

export class UserStateGraphEngine {

    static initialize(): UserStateGraph {
        return {
            nodes: JSON.parse(JSON.stringify(INITIAL_NODES)), // Deep copy
            lastComputeDate: new Date().toISOString()
        };
    }

    /**
     * Update Nodes based on Daily Check-In Metrics
     */
    static updateFromMetrics(graph: UserStateGraph, metric: DailyMetric): UserStateGraph {
        const newGraph = { ...graph, nodes: { ...graph.nodes } };
        
        // 1. Sleep Consistency Node
        // Input: Sleep Quality (1-5). Normalized to 0-100.
        this.updateNodeValue(newGraph, 'sleep_consistency', (metric.sleepQuality / 5) * 100);

        // 2. Stress Resilience Node
        // Input: Stress Level (1-5). Inverted (1 is high resilience, 5 is low).
        const resilience = ((6 - metric.stressLevel) / 5) * 100;
        this.updateNodeValue(newGraph, 'stress_resilience', resilience);

        // 3. Energy Stability Node
        // Input: Energy Level (1-5) AND Friction presence.
        let energyScore = (metric.energyLevel / 5) * 100;
        // If friction detected in afternoon, penalize stability score
        if (metric.frictionBlocks && (metric.frictionBlocks.includes('Afternoon') || metric.frictionBlocks.includes('Mid-Day'))) {
            energyScore -= 15;
        }
        this.updateNodeValue(newGraph, 'energy_stability', Math.max(0, energyScore));

        newGraph.lastComputeDate = new Date().toISOString();
        return newGraph;
    }

    /**
     * Update Nodes based on Protocol Practice Log
     */
    static updateFromPractice(graph: UserStateGraph, log: PracticeLogEntry, practiceCategory: string): UserStateGraph {
        const newGraph = { ...graph, nodes: { ...graph.nodes } };

        // 1. Adherence Strength
        // Completed = 100, Skipped = 0.
        const score = log.status === 'completed' ? 100 : 0;
        this.updateNodeValue(newGraph, 'adherence_strength', score);

        // 2. Morning Activation
        // Specific check for morning protocols
        if (['sunlight_viewing', 'cold_exposure', 'protein_breakfast'].includes(log.practiceId)) {
            this.updateNodeValue(newGraph, 'morning_activation', score);
        }

        // 3. Category Specific Reinforcement
        // If user completes a 'Metabolism' protocol, slightly boost metabolic health confidence
        if (practiceCategory === 'Diet' || practiceCategory === 'Longevity') {
             // We don't have direct metric for metabolism usually, but adherence to these proxies health
             // So we update it gently only on completion
             if (log.status === 'completed') {
                 this.updateNodeValue(newGraph, 'metabolic_health', 80); // Assume positive signal
             }
        }

        newGraph.lastComputeDate = new Date().toISOString();
        return newGraph;
    }

    /**
     * Core Algorithm: Update a single node's stats
     */
    private static updateNodeValue(graph: UserStateGraph, nodeId: string, rawValue: number) {
        const node = graph.nodes[nodeId];
        if (!node) return;

        // A. Add Data Point
        const newPoints = [rawValue, ...node.dataPoints].slice(0, MAX_HISTORY_WINDOW);
        
        // B. Calculate Baseline (Long-Term Weighted Average)
        // Previous baseline has 90% weight, new value has 10% (Slow moving)
        // If no baseline yet (confidence 0), take raw value.
        const weight = node.confidenceScore === 0 ? 1 : 0.1;
        const newBaseline = (node.baselineValue * (1 - weight)) + (rawValue * weight);

        // C. Calculate Trend (Short-Term vs Mid-Term)
        // Short: Last 3 days. Mid: Last 14 days.
        const shortAvg = this.average(newPoints.slice(0, 3));
        const midAvg = this.average(newPoints.slice(0, 14));
        
        let trend: StateNode['currentTrend'] = 'stable';
        if (shortAvg > midAvg + 5) trend = 'improving';
        else if (shortAvg < midAvg - 5) trend = 'declining';
        
        // Volatility check: Standard Deviation
        if (this.standardDeviation(newPoints.slice(0, 7)) > 20) {
            trend = 'volatile';
        }

        // D. Update Confidence & Decay
        const daysSinceLast = (new Date().getTime() - new Date(node.lastUpdated).getTime()) / (1000 * 60 * 60 * 24);
        let newConfidence = Math.min(100, node.confidenceScore + 5); // Add confidence on new data
        
        if (daysSinceLast > DECAY_DAYS) {
            newConfidence *= 0.8; // Decay
        }

        // Apply Updates
        graph.nodes[nodeId] = {
            ...node,
            baselineValue: newBaseline,
            currentTrend: trend,
            confidenceScore: newConfidence,
            lastUpdated: new Date().toISOString(),
            dataPoints: newPoints
        };
    }

    /**
     * Generate Profile for the Guidance Engine
     */
    static getProfile(graph: UserStateGraph): GraphProfile {
        const profile: GraphProfile = {
            dominantPatterns: [],
            improvementAreas: [],
            stableStrengths: [],
            longTermBias: {}
        };

        Object.values(graph.nodes).forEach(node => {
            if (node.confidenceScore < 30) return; // Ignore low confidence nodes

            // 1. Identify Strengths (High baseline, stable/improving)
            if (node.baselineValue > 70 && (node.currentTrend === 'stable' || node.currentTrend === 'improving')) {
                profile.stableStrengths.push(node.nodeId);
            }

            // 2. Identify Improvement Areas (Low baseline OR declining)
            if (node.baselineValue < 40 || node.currentTrend === 'declining') {
                profile.improvementAreas.push(node.nodeId);
            }

            // 3. Patterns & Volatility
            if (node.currentTrend === 'volatile') {
                profile.dominantPatterns.push(`${node.metricName} is Volatile`);
            }
        });

        // 4. Calculate Biases (Influence Protocol Weighting)
        // If Sleep Consistency is low, boost Sleep Category.
        const sleepNode = graph.nodes['sleep_consistency'];
        if (sleepNode && sleepNode.baselineValue < 50) {
            profile.longTermBias['sleep'] = 20; // +20 Weight to sleep protocols
        }

        // If Morning Activation is low, boost activation protocols
        const activationNode = graph.nodes['morning_activation'];
        if (activationNode && activationNode.baselineValue < 50) {
             // Specific protocol IDs
             profile.longTermBias['sunlight_viewing'] = 25;
             profile.longTermBias['cold_exposure'] = 15;
        }

        return profile;
    }

    // --- Helpers ---

    private static average(arr: number[]): number {
        if (arr.length === 0) return 0;
        return arr.reduce((a, b) => a + b, 0) / arr.length;
    }

    private static standardDeviation(arr: number[]): number {
        if (arr.length === 0) return 0;
        const avg = this.average(arr);
        const squareDiffs = arr.map(v => Math.pow(v - avg, 2));
        const avgSquareDiff = this.average(squareDiffs);
        return Math.sqrt(avgSquareDiff);
    }
}
