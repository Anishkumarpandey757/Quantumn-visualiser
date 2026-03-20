import React, { useState, useMemo } from 'react';
import { useGraphStore } from '../state/useGraphStore';

// Simple quantum state representation
interface QuantumState {
  amplitude0: number; // |0⟩ amplitude
  amplitude1: number; // |1⟩ amplitude
  phase: number;      // Global phase
}

// Quantum gate matrices (simplified for real numbers)
const quantumGates = {
  H: [[1, 1], [1, -1]].map(row => row.map(val => val / Math.sqrt(2))), // Hadamard
  X: [[0, 1], [1, 0]], // Pauli-X (NOT)
  Y: [[0, -1], [1, 0]], // Pauli-Y (simplified)
  Z: [[1, 0], [0, -1]], // Pauli-Z
  I: [[1, 0], [0, 1]], // Identity
};

export default function QuantumSimulator() {
  const { nodes, edges } = useGraphStore();
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResults, setSimulationResults] = useState<QuantumState[]>([]);

  // Initialize quantum states based on node quantum states
  const initialStates = useMemo(() => {
    return nodes.map(node => {
      const state: QuantumState = { amplitude0: 0, amplitude1: 0, phase: 0 };
      
      switch (node.quantumState) {
        case '|0⟩':
          state.amplitude0 = 1;
          break;
        case '|1⟩':
          state.amplitude1 = 1;
          break;
        case '|+⟩':
          state.amplitude0 = 1 / Math.sqrt(2);
          state.amplitude1 = 1 / Math.sqrt(2);
          break;
        case '|-⟩':
          state.amplitude0 = 1 / Math.sqrt(2);
          state.amplitude1 = -1 / Math.sqrt(2);
          break;
        case '|i⟩':
          state.amplitude0 = 1 / Math.sqrt(2);
          state.amplitude1 = 1 / Math.sqrt(2);
          state.phase = Math.PI / 2;
          break;
        case '|-i⟩':
          state.amplitude0 = 1 / Math.sqrt(2);
          state.amplitude1 = 1 / Math.sqrt(2);
          state.phase = -Math.PI / 2;
          break;
        default:
          state.amplitude0 = 1;
      }
      
      return state;
    });
  }, [nodes]);

  const simulateCircuit = () => {
    setIsSimulating(true);
    
    // Simple simulation: apply gates in order
    let currentStates = [...initialStates];
    
    edges.forEach(edge => {
      const fromIndex = nodes.findIndex(n => n.id === edge.from);
      const toIndex = nodes.findIndex(n => n.id === edge.to);
      
      if (fromIndex !== -1 && toIndex !== -1) {
        // Apply quantum gate
        const gate = quantumGates[edge.quantumGate as keyof typeof quantumGates] || quantumGates.I;
        
        // For simplicity, just apply the gate to the target qubit
        const targetState = currentStates[toIndex];
        const newAmplitude0 = gate[0][0] * targetState.amplitude0 + gate[0][1] * targetState.amplitude1;
        const newAmplitude1 = gate[1][0] * targetState.amplitude0 + gate[1][1] * targetState.amplitude1;
        
        currentStates[toIndex] = {
          amplitude0: newAmplitude0,
          amplitude1: newAmplitude1,
          phase: targetState.phase
        };
      }
    });
    
    setSimulationResults(currentStates);
    setIsSimulating(false);
  };

  const getStateDescription = (state: QuantumState) => {
    const prob0 = Math.abs(state.amplitude0) ** 2;
    const prob1 = Math.abs(state.amplitude1) ** 2;
    
    if (prob0 > 0.99) return '|0⟩';
    if (prob1 > 0.99) return '|1⟩';
    if (Math.abs(prob0 - prob1) < 0.01) {
      if (Math.abs(state.phase) < 0.1) return '|+⟩';
      if (Math.abs(state.phase - Math.PI) < 0.1) return '|-⟩';
      if (Math.abs(state.phase - Math.PI/2) < 0.1) return '|i⟩';
      if (Math.abs(state.phase + Math.PI/2) < 0.1) return '|-i⟩';
    }
    
    return `Superposition (${(prob0 * 100).toFixed(1)}% |0⟩, ${(prob1 * 100).toFixed(1)}% |1⟩)`;
  };

  return (
    <div className="p-4 bg-white border rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Quantum Circuit Simulator</h3>
        <button
          onClick={simulateCircuit}
          disabled={isSimulating}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
        >
          {isSimulating ? 'Simulating...' : 'Run Simulation'}
        </button>
      </div>

      <div className="space-y-4">
        {/* Initial States */}
        <div>
          <h4 className="font-medium text-gray-700 mb-2">Initial States:</h4>
          <div className="grid grid-cols-2 gap-2">
            {nodes.map((node, index) => (
              <div key={node.id} className="text-sm p-2 bg-gray-50 rounded">
                <span className="font-medium">{node.label}:</span> {node.quantumState}
              </div>
            ))}
          </div>
        </div>

        {/* Circuit */}
        {edges.length > 0 && (
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Circuit:</h4>
            <div className="space-y-1">
              {edges.map(edge => {
                const fromNode = nodes.find(n => n.id === edge.from);
                const toNode = nodes.find(n => n.id === edge.to);
                return (
                  <div key={edge.id} className="text-sm p-2 bg-blue-50 rounded">
                    {fromNode?.label} → {toNode?.label}: {edge.quantumGate}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Simulation Results */}
        {simulationResults.length > 0 && (
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Final States:</h4>
            <div className="grid grid-cols-2 gap-2">
              {nodes.map((node, index) => (
                <div key={node.id} className="text-sm p-2 bg-green-50 rounded">
                  <span className="font-medium">{node.label}:</span> {getStateDescription(simulationResults[index])}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="text-xs text-gray-500">
          <p>This is a simplified quantum simulator. For accurate results, use a full quantum computing framework.</p>
        </div>
      </div>
    </div>
  );
}
