import React from 'react';
import { useGraphStore } from '../state/useGraphStore';

export default function MeasurementDisplay() {
  const { selectedNode, nodes, edges } = useGraphStore();
  const selectedNodeData = nodes.find(n => n.id === selectedNode);

  if (!selectedNodeData) {
    return (
      <div className="absolute top-20 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg z-10 max-w-xs">
        <div className="text-xs text-gray-600">
          Select a node to view measurements
        </div>
      </div>
    );
  }

  // Calculate distances to connected nodes
  const connectedEdges = edges.filter(e => e.source === selectedNode || e.target === selectedNode);
  const connections = connectedEdges.map(edge => {
    const otherNodeId = edge.source === selectedNode ? edge.target : edge.source;
    const otherNode = nodes.find(n => n.id === otherNodeId);
    if (!otherNode) return null;

    const distance = Math.sqrt(
      Math.pow(selectedNodeData.pos[0] - otherNode.pos[0], 2) +
      Math.pow(selectedNodeData.pos[1] - otherNode.pos[1], 2) +
      Math.pow(selectedNodeData.pos[2] - otherNode.pos[2], 2)
    );

    return {
      node: otherNode,
      distance: distance.toFixed(2),
      gate: edge.quantumGate
    };
  }).filter(Boolean);

  return (
    <div className="absolute top-20 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg z-10 max-w-xs">
      <h4 className="font-semibold text-gray-800 mb-2 text-sm">Selected Node: {selectedNodeData.label}</h4>
      
      {/* Position */}
      <div className="mb-3">
        <div className="text-xs text-gray-600 mb-1">Position:</div>
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="text-red-600">X: {selectedNodeData.pos[0].toFixed(2)}</div>
          <div className="text-green-600">Y: {selectedNodeData.pos[1].toFixed(2)}</div>
          <div className="text-blue-600">Z: {selectedNodeData.pos[2].toFixed(2)}</div>
        </div>
      </div>

      {/* Quantum State */}
      <div className="mb-3">
        <div className="text-xs text-gray-600 mb-1">Quantum State:</div>
        <div className="text-sm font-medium text-purple-600">{selectedNodeData.quantumState || '|0⟩'}</div>
      </div>

      {/* Connections */}
      {connections.length > 0 && (
        <div>
          <div className="text-xs text-gray-600 mb-1">Connections ({connections.length}):</div>
          <div className="space-y-1">
            {connections.map((conn, index) => (
              <div key={index} className="text-xs">
                <span className="text-blue-600">{conn.node.label}</span>
                <span className="text-gray-500"> • </span>
                <span className="text-green-600">{conn.distance} units</span>
                <span className="text-gray-500"> • </span>
                <span className="text-orange-600">{conn.gate}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
