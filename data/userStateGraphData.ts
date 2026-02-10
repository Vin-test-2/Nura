
import { StateNode, StateEdge } from '../types';

// Initial Template for Nodes
export const INITIAL_NODES: Record<string, StateNode> = {
    'sleep_consistency': {
        nodeId: 'sleep_consistency',
        category: 'sleep',
        metricName: 'Sleep Consistency',
        baselineValue: 50,
        currentTrend: 'stable',
        confidenceScore: 0,
        lastUpdated: new Date().toISOString(),
        dataPoints: []
    },
    'morning_activation': {
        nodeId: 'morning_activation',
        category: 'energy',
        metricName: 'Morning Activation Reliability',
        baselineValue: 50,
        currentTrend: 'stable',
        confidenceScore: 0,
        lastUpdated: new Date().toISOString(),
        dataPoints: []
    },
    'stress_resilience': {
        nodeId: 'stress_resilience',
        category: 'stress',
        metricName: 'Stress Volatility',
        baselineValue: 50,
        currentTrend: 'stable',
        confidenceScore: 0,
        lastUpdated: new Date().toISOString(),
        dataPoints: []
    },
    'adherence_strength': {
        nodeId: 'adherence_strength',
        category: 'adherence',
        metricName: 'Protocol Adherence',
        baselineValue: 50,
        currentTrend: 'stable',
        confidenceScore: 0,
        lastUpdated: new Date().toISOString(),
        dataPoints: []
    },
    'energy_stability': {
        nodeId: 'energy_stability',
        category: 'energy',
        metricName: 'Afternoon Energy Stability',
        baselineValue: 50,
        currentTrend: 'stable',
        confidenceScore: 0,
        lastUpdated: new Date().toISOString(),
        dataPoints: []
    },
    'metabolic_health': {
        nodeId: 'metabolic_health',
        category: 'metabolism',
        metricName: 'Metabolic Signals',
        baselineValue: 50,
        currentTrend: 'stable',
        confidenceScore: 0,
        lastUpdated: new Date().toISOString(),
        dataPoints: []
    }
};

// Causal Relationships (Knowledge Graph)
export const GRAPH_EDGES: StateEdge[] = [
    {
        edgeId: 'sleep_to_energy',
        sourceNode: 'sleep_consistency',
        targetNode: 'energy_stability',
        influenceType: 'positive',
        influenceStrength: 9
    },
    {
        edgeId: 'activation_to_sleep',
        sourceNode: 'morning_activation',
        targetNode: 'sleep_consistency',
        influenceType: 'positive',
        influenceStrength: 8
    },
    {
        edgeId: 'stress_to_sleep',
        sourceNode: 'stress_resilience',
        targetNode: 'sleep_consistency',
        influenceType: 'positive', // High resilience = better sleep
        influenceStrength: 8
    },
    {
        edgeId: 'adherence_to_activation',
        sourceNode: 'adherence_strength',
        targetNode: 'morning_activation',
        influenceType: 'positive',
        influenceStrength: 7
    }
];
