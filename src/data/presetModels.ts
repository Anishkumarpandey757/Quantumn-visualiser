import { PresetModel } from '../types';

export const presetModels: PresetModel[] = [
  {
    id: 'bb84-qkd',
    name: 'BB84 QKD Protocol',
    description: 'Baseline quantum key distribution protocol for secure communication between Alice and Bob',
    category: 'security',
    nodes: [
      // Alice's qubits
      { id: 'alice-q1', label: 'Alice Q1', pos: [-4, 0, 0], color: '#3b82f6', radius: 0.3, quantumState: '|0⟩' },
      { id: 'alice-q2', label: 'Alice Q2', pos: [-4, 0, 2], color: '#3b82f6', radius: 0.3, quantumState: '|+⟩' },
      { id: 'alice-q3', label: 'Alice Q3', pos: [-4, 0, 4], color: '#3b82f6', radius: 0.3, quantumState: '|1⟩' },
      { id: 'alice-q4', label: 'Alice Q4', pos: [-4, 0, 6], color: '#3b82f6', radius: 0.3, quantumState: '|-⟩' },
      
      // Bob's measurement qubits
      { id: 'bob-q1', label: 'Bob Q1', pos: [4, 0, 0], color: '#ef4444', radius: 0.3, quantumState: '|0⟩' },
      { id: 'bob-q2', label: 'Bob Q2', pos: [4, 0, 2], color: '#ef4444', radius: 0.3, quantumState: '|+⟩' },
      { id: 'bob-q3', label: 'Bob Q3', pos: [4, 0, 4], color: '#ef4444', radius: 0.3, quantumState: '|1⟩' },
      { id: 'bob-q4', label: 'Bob Q4', pos: [4, 0, 6], color: '#ef4444', radius: 0.3, quantumState: '|-⟩' },
      
      // Quantum channel
      { id: 'channel', label: 'Quantum Channel', pos: [0, 0, 3], color: '#10b981', radius: 0.2, quantumState: '|ψ⟩' },
      
      // Classical channel
      { id: 'classical', label: 'Classical Channel', pos: [0, 1, 3], color: '#f59e0b', radius: 0.2, quantumState: '|0⟩' },
    ],
    edges: [
      { id: 'e1', source: 'alice-q1', target: 'channel', quantumGate: 'H' },
      { id: 'e2', source: 'alice-q2', target: 'channel', quantumGate: 'X' },
      { id: 'e3', source: 'alice-q3', target: 'channel', quantumGate: 'H' },
      { id: 'e4', source: 'alice-q4', target: 'channel', quantumGate: 'X' },
      { id: 'e5', source: 'channel', target: 'bob-q1', quantumGate: 'H' },
      { id: 'e6', source: 'channel', target: 'bob-q2', quantumGate: 'X' },
      { id: 'e7', source: 'channel', target: 'bob-q3', quantumGate: 'H' },
      { id: 'e8', source: 'channel', target: 'bob-q4', quantumGate: 'X' },
      { id: 'e9', source: 'alice-q1', target: 'classical', quantumGate: 'CNOT' },
      { id: 'e10', source: 'bob-q1', target: 'classical', quantumGate: 'CNOT' },
    ]
  },
  
  {
    id: 'quantum-teleportation',
    name: 'Quantum Teleportation',
    description: 'Core communication primitive for transferring quantum state from Alice to Bob using entanglement',
    category: 'communication',
    nodes: [
      // Alice's qubits
      { id: 'alice-psi', label: '|ψ⟩', pos: [-3, 0, 0], color: '#8b5cf6', radius: 0.4, quantumState: '|+⟩' },
      { id: 'alice-bell', label: 'Bell Pair', pos: [-3, 0, 2], color: '#3b82f6', radius: 0.3, quantumState: '|Φ⁺⟩' },
      
      // Bob's qubit
      { id: 'bob-bell', label: 'Bell Pair', pos: [3, 0, 2], color: '#ef4444', radius: 0.3, quantumState: '|Φ⁺⟩' },
      { id: 'bob-out', label: '|ψ⟩', pos: [3, 0, 0], color: '#10b981', radius: 0.4, quantumState: '|0⟩' },
      
      // Bell measurement
      { id: 'bell-measure', label: 'Bell Measurement', pos: [0, 0, 1], color: '#f59e0b', radius: 0.3, quantumState: '|0⟩' },
      
      // Classical communication
      { id: 'classical-comm', label: 'Classical', pos: [0, 1, 1], color: '#6b7280', radius: 0.2, quantumState: '|0⟩' },
    ],
    edges: [
      { id: 'e1', source: 'alice-psi', target: 'bell-measure', quantumGate: 'CNOT' },
      { id: 'e2', source: 'alice-bell', target: 'bell-measure', quantumGate: 'H' },
      { id: 'e3', source: 'bell-measure', target: 'classical-comm', quantumGate: 'CNOT' },
      { id: 'e4', source: 'classical-comm', target: 'bob-bell', quantumGate: 'X' },
      { id: 'e5', source: 'classical-comm', target: 'bob-out', quantumGate: 'Z' },
      { id: 'e6', source: 'alice-bell', target: 'bob-bell', quantumGate: 'Bell' },
    ]
  },
  
  {
    id: 'entanglement-swapping',
    name: 'Entanglement Swapping (Repeater)',
    description: 'Quantum networking protocol for extending entanglement over long distances',
    category: 'networking',
    nodes: [
      // Alice's qubit
      { id: 'alice', label: 'Alice', pos: [-4, 0, 0], color: '#3b82f6', radius: 0.3, quantumState: '|0⟩' },
      
      // Repeater station
      { id: 'repeater-q1', label: 'Repeater Q1', pos: [0, 0, -2], color: '#f59e0b', radius: 0.3, quantumState: '|Φ⁺⟩' },
      { id: 'repeater-q2', label: 'Repeater Q2', pos: [0, 0, 2], color: '#f59e0b', radius: 0.3, quantumState: '|Φ⁺⟩' },
      { id: 'bell-measure', label: 'Bell Measurement', pos: [0, 0, 0], color: '#ef4444', radius: 0.3, quantumState: '|0⟩' },
      
      // Bob's qubit
      { id: 'bob', label: 'Bob', pos: [4, 0, 0], color: '#10b981', radius: 0.3, quantumState: '|0⟩' },
      
      // Classical communication
      { id: 'classical', label: 'Classical', pos: [0, 1, 0], color: '#6b7280', radius: 0.2, quantumState: '|0⟩' },
    ],
    edges: [
      { id: 'e1', source: 'alice', target: 'repeater-q1', quantumGate: 'Bell' },
      { id: 'e2', source: 'repeater-q1', target: 'bell-measure', quantumGate: 'CNOT' },
      { id: 'e3', source: 'repeater-q2', target: 'bell-measure', quantumGate: 'H' },
      { id: 'e4', source: 'bell-measure', target: 'classical', quantumGate: 'CNOT' },
      { id: 'e5', source: 'classical', target: 'bob', quantumGate: 'X' },
      { id: 'e6', source: 'repeater-q2', target: 'bob', quantumGate: 'Bell' },
    ]
  },
  
  {
    id: '3-qubit-error-correction',
    name: '3-Qubit Error Correction',
    description: 'Fault-tolerant quantum error correction using three qubits to protect one logical qubit',
    category: 'error-correction',
    nodes: [
      // Logical qubit
      { id: 'logical', label: '|ψ⟩', pos: [0, 0, 0], color: '#8b5cf6', radius: 0.4, quantumState: '|+⟩' },
      
      // Physical qubits
      { id: 'phys-1', label: 'Q1', pos: [-2, 0, -1], color: '#3b82f6', radius: 0.3, quantumState: '|0⟩' },
      { id: 'phys-2', label: 'Q2', pos: [0, 0, -1], color: '#3b82f6', radius: 0.3, quantumState: '|0⟩' },
      { id: 'phys-3', label: 'Q3', pos: [2, 0, -1], color: '#3b82f6', radius: 0.3, quantumState: '|0⟩' },
      
      // Syndrome measurement
      { id: 'syndrome-1', label: 'S1', pos: [-1, 0, 1], color: '#ef4444', radius: 0.2, quantumState: '|0⟩' },
      { id: 'syndrome-2', label: 'S2', pos: [1, 0, 1], color: '#ef4444', radius: 0.2, quantumState: '|0⟩' },
      
      // Error correction
      { id: 'correction', label: 'Correction', pos: [0, 1, 0], color: '#10b981', radius: 0.3, quantumState: '|0⟩' },
    ],
    edges: [
      { id: 'e1', source: 'logical', target: 'phys-1', quantumGate: 'CNOT' },
      { id: 'e2', source: 'logical', target: 'phys-2', quantumGate: 'CNOT' },
      { id: 'e3', source: 'logical', target: 'phys-3', quantumGate: 'CNOT' },
      { id: 'e4', source: 'phys-1', target: 'syndrome-1', quantumGate: 'CNOT' },
      { id: 'e5', source: 'phys-2', target: 'syndrome-1', quantumGate: 'CNOT' },
      { id: 'e6', source: 'phys-2', target: 'syndrome-2', quantumGate: 'CNOT' },
      { id: 'e7', source: 'phys-3', target: 'syndrome-2', quantumGate: 'CNOT' },
      { id: 'e8', source: 'syndrome-1', target: 'correction', quantumGate: 'X' },
      { id: 'e9', source: 'syndrome-2', target: 'correction', quantumGate: 'Z' },
    ]
  },
  
  {
    id: 'eavesdropping-attack',
    name: 'Eavesdropping Attack on BB84',
    description: 'Security threat demonstration showing how Eve can intercept BB84 protocol',
    category: 'attack',
    nodes: [
      // Alice's qubits
      { id: 'alice-q1', label: 'Alice Q1', pos: [-4, 0, 0], color: '#3b82f6', radius: 0.3, quantumState: '|0⟩' },
      { id: 'alice-q2', label: 'Alice Q2', pos: [-4, 0, 2], color: '#3b82f6', radius: 0.3, quantumState: '|+⟩' },
      
      // Eve's intercepting qubits
      { id: 'eve-q1', label: 'Eve Q1', pos: [-1, 0, 0], color: '#ef4444', radius: 0.3, quantumState: '|0⟩' },
      { id: 'eve-q2', label: 'Eve Q2', pos: [-1, 0, 2], color: '#ef4444', radius: 0.3, quantumState: '|0⟩' },
      { id: 'eve-measure', label: 'Eve Measure', pos: [-1, 1, 1], color: '#dc2626', radius: 0.2, quantumState: '|0⟩' },
      
      // Bob's qubits
      { id: 'bob-q1', label: 'Bob Q1', pos: [2, 0, 0], color: '#10b981', radius: 0.3, quantumState: '|0⟩' },
      { id: 'bob-q2', label: 'Bob Q2', pos: [2, 0, 2], color: '#10b981', radius: 0.3, quantumState: '|0⟩' },
      
      // Quantum channels
      { id: 'channel-1', label: 'Channel 1', pos: [-2.5, 0, 0], color: '#6b7280', radius: 0.2, quantumState: '|ψ⟩' },
      { id: 'channel-2', label: 'Channel 2', pos: [-2.5, 0, 2], color: '#6b7280', radius: 0.2, quantumState: '|ψ⟩' },
      { id: 'channel-3', label: 'Channel 3', pos: [0.5, 0, 0], color: '#6b7280', radius: 0.2, quantumState: '|ψ⟩' },
      { id: 'channel-4', label: 'Channel 4', pos: [0.5, 0, 2], color: '#6b7280', radius: 0.2, quantumState: '|ψ⟩' },
    ],
    edges: [
      { id: 'e1', source: 'alice-q1', target: 'channel-1', quantumGate: 'H' },
      { id: 'e2', source: 'alice-q2', target: 'channel-2', quantumGate: 'X' },
      { id: 'e3', source: 'channel-1', target: 'eve-q1', quantumGate: 'CNOT' },
      { id: 'e4', source: 'channel-2', target: 'eve-q2', quantumGate: 'CNOT' },
      { id: 'e5', source: 'eve-q1', target: 'eve-measure', quantumGate: 'H' },
      { id: 'e6', source: 'eve-q2', target: 'eve-measure', quantumGate: 'X' },
      { id: 'e7', source: 'eve-q1', target: 'channel-3', quantumGate: 'H' },
      { id: 'e8', source: 'eve-q2', target: 'channel-4', quantumGate: 'X' },
      { id: 'e9', source: 'channel-3', target: 'bob-q1', quantumGate: 'H' },
      { id: 'e10', source: 'channel-4', target: 'bob-q2', quantumGate: 'X' },
    ]
  }
];
