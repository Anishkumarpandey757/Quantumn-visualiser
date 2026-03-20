import React from 'react';
import { useGraphStore } from '../../state/useGraphStore';

const QuantumStateButton = ({ state, label, onClick, isActive }: {
  state: string;
  label: string;
  onClick: () => void;
  isActive: boolean;
}) => (
  <button
    className={`px-3 py-2 text-sm rounded-lg transition-colors ${
      isActive 
        ? 'bg-blue-500 text-white' 
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    }`}
    onClick={onClick}
    title={`Set quantum state to ${state}`}
  >
    {label}
  </button>
);

const QuantumGateButton = ({ gate, label, onClick, isActive }: {
  gate: string;
  label: string;
  onClick: () => void;
  isActive: boolean;
}) => (
  <button
    className={`px-3 py-2 text-sm rounded-lg transition-colors ${
      isActive 
        ? 'bg-green-500 text-white' 
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    }`}
    onClick={onClick}
    title={`Set quantum gate to ${gate}`}
  >
    {label}
  </button>
);

export function QuantumToolbar() {
  const { 
    selectedNode, 
    selectedEdge, 
    nodes, 
    edges,
    setNodeQuantumState, 
    setEdgeQuantumGate,
    deleteNode,
    deleteEdge
  } = useGraphStore();

  const selectedNodeData = nodes.find(n => n.id === selectedNode);
  const selectedEdgeData = edges.find(e => e.id === selectedEdge);

  const quantumStates = [
    { state: '|0⟩', label: '|0⟩' },
    { state: '|1⟩', label: '|1⟩' },
    { state: '|+⟩', label: '|+⟩' },
    { state: '|-⟩', label: '|-⟩' },
    { state: '|i⟩', label: '|i⟩' },
    { state: '|-i⟩', label: '|-i⟩' }
  ];

  const quantumGates = [
    { gate: 'H', label: 'H' },
    { gate: 'X', label: 'X' },
    { gate: 'Y', label: 'Y' },
    { gate: 'Z', label: 'Z' },
    { gate: 'CNOT', label: 'CNOT' },
    { gate: 'SWAP', label: 'SWAP' },
    { gate: 'Phase', label: 'Phase' }
  ];

  const handleDelete = () => {
    if (selectedNode) {
      if (confirm('Delete selected node?')) {
        deleteNode(selectedNode);
      }
    } else if (selectedEdge) {
      if (confirm('Delete selected edge?')) {
        deleteEdge(selectedEdge);
      }
    }
  };

  return (
    <div className="flex items-center gap-4 p-4 bg-white border-b">
      {/* Selection Info */}
      <div className="flex items-center gap-2 text-sm text-gray-600">
        {selectedNodeData && (
          <span>Selected Node: {selectedNodeData.label} ({selectedNodeData.quantumState})</span>
        )}
        {selectedEdgeData && (
          <span>Selected Edge: {selectedEdgeData.quantumGate}</span>
        )}
        {!selectedNodeData && !selectedEdgeData && (
          <span>No selection</span>
        )}
      </div>

      {/* Quantum States (for nodes) */}
      {selectedNode && (
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Quantum State:</span>
          <div className="flex gap-1">
            {quantumStates.map(({ state, label }) => (
              <QuantumStateButton
                key={state}
                state={state}
                label={label}
                onClick={() => setNodeQuantumState(selectedNode, state as any)}
                isActive={selectedNodeData?.quantumState === state}
              />
            ))}
          </div>
        </div>
      )}

      {/* Quantum Gates (for edges) */}
      {selectedEdge && (
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Quantum Gate:</span>
          <div className="flex gap-1">
            {quantumGates.map(({ gate, label }) => (
              <QuantumGateButton
                key={gate}
                gate={gate}
                label={label}
                onClick={() => setEdgeQuantumGate(selectedEdge, gate as any)}
                isActive={selectedEdgeData?.quantumGate === gate}
              />
            ))}
          </div>
        </div>
      )}

      {/* Delete Button */}
      {(selectedNode || selectedEdge) && (
        <button
          className="px-3 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          onClick={handleDelete}
          title="Delete selected element"
        >
          Delete
        </button>
      )}

      {/* Instructions */}
      <div className="text-xs text-gray-500 ml-auto">
        <div>Click: Select | Double-click: Change state/gate | Right-click: Random rotation</div>
        <div>Shift+Click: Connect nodes | Arrow keys: Move selected node | Delete: Remove element</div>
      </div>
    </div>
  );
}
