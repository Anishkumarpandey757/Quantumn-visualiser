import React, { useState, useEffect } from 'react';
import { useGraphStore } from '../state/useGraphStore';

export default function DisplacementInput() {
  const { selectedNode, nodes, setNodePos } = useGraphStore();
  const [displacement, setDisplacement] = useState({ x: 0, y: 0, z: 0 });
  const [absolutePosition, setAbsolutePosition] = useState({ x: 0, y: 0, z: 0 });

  const selectedNodeData = nodes.find(n => n.id === selectedNode);

  // Update absolute position when selected node changes
  useEffect(() => {
    if (selectedNodeData) {
      setAbsolutePosition({
        x: selectedNodeData.pos[0],
        y: selectedNodeData.pos[1],
        z: selectedNodeData.pos[2]
      });
      setDisplacement({ x: 0, y: 0, z: 0 });
    }
  }, [selectedNodeData]);

  const handleDisplacementChange = (axis: 'x' | 'y' | 'z', value: number) => {
    setDisplacement(prev => ({ ...prev, [axis]: value }));
  };

  const handleAbsoluteChange = (axis: 'x' | 'y' | 'z', value: number) => {
    setAbsolutePosition(prev => ({ ...prev, [axis]: value }));
  };

  const applyDisplacement = () => {
    if (!selectedNodeData) return;
    
    const newPos: [number, number, number] = [
      selectedNodeData.pos[0] + displacement.x,
      selectedNodeData.pos[1] + displacement.y,
      selectedNodeData.pos[2] + displacement.z
    ];
    
    setNodePos(selectedNode, newPos);
    setDisplacement({ x: 0, y: 0, z: 0 });
  };

  const applyAbsolutePosition = () => {
    if (!selectedNodeData) return;
    
    const newPos: [number, number, number] = [
      absolutePosition.x,
      absolutePosition.y,
      absolutePosition.z
    ];
    
    setNodePos(selectedNode, newPos);
  };

  const resetToOrigin = () => {
    if (!selectedNodeData) return;
    setNodePos(selectedNode, [0, 0, 0]);
  };

  if (!selectedNodeData) {
    return (
      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg z-10 w-80">
        <h3 className="font-semibold text-gray-800 mb-2">Node Positioning</h3>
        <div className="text-xs text-gray-600">
          Select a node to enable positioning controls
        </div>
      </div>
    );
  }

  return (
    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg z-10 w-80">
      <h3 className="font-semibold text-gray-800 mb-3">Node Positioning</h3>
      
      {/* Current Position */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Current Position</h4>
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="text-red-600">X: {selectedNodeData.pos[0].toFixed(2)}</div>
          <div className="text-green-600">Y: {selectedNodeData.pos[1].toFixed(2)}</div>
          <div className="text-blue-600">Z: {selectedNodeData.pos[2].toFixed(2)}</div>
        </div>
      </div>

      {/* Displacement Input */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Displacement</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <label className="text-xs text-red-600 w-4">X:</label>
            <input
              type="number"
              step="0.1"
              value={displacement.x}
              onChange={(e) => handleDisplacementChange('x', parseFloat(e.target.value) || 0)}
              className="flex-1 px-2 py-1 text-xs border rounded bg-white/50"
              placeholder="0.0"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs text-green-600 w-4">Y:</label>
            <input
              type="number"
              step="0.1"
              value={displacement.y}
              onChange={(e) => handleDisplacementChange('y', parseFloat(e.target.value) || 0)}
              className="flex-1 px-2 py-1 text-xs border rounded bg-white/50"
              placeholder="0.0"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs text-blue-600 w-4">Z:</label>
            <input
              type="number"
              step="0.1"
              value={displacement.z}
              onChange={(e) => handleDisplacementChange('z', parseFloat(e.target.value) || 0)}
              className="flex-1 px-2 py-1 text-xs border rounded bg-white/50"
              placeholder="0.0"
            />
          </div>
        </div>
        <button
          onClick={applyDisplacement}
          className="mt-2 w-full px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Apply Displacement
        </button>
      </div>

      {/* Absolute Position Input */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Absolute Position</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <label className="text-xs text-red-600 w-4">X:</label>
            <input
              type="number"
              step="0.1"
              value={absolutePosition.x}
              onChange={(e) => handleAbsoluteChange('x', parseFloat(e.target.value) || 0)}
              className="flex-1 px-2 py-1 text-xs border rounded bg-white/50"
              placeholder="0.0"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs text-green-600 w-4">Y:</label>
            <input
              type="number"
              step="0.1"
              value={absolutePosition.y}
              onChange={(e) => handleAbsoluteChange('y', parseFloat(e.target.value) || 0)}
              className="flex-1 px-2 py-1 text-xs border rounded bg-white/50"
              placeholder="0.0"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs text-blue-600 w-4">Z:</label>
            <input
              type="number"
              step="0.1"
              value={absolutePosition.z}
              onChange={(e) => handleAbsoluteChange('z', parseFloat(e.target.value) || 0)}
              className="flex-1 px-2 py-1 text-xs border rounded bg-white/50"
              placeholder="0.0"
            />
          </div>
        </div>
        <button
          onClick={applyAbsolutePosition}
          className="mt-2 w-full px-3 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600"
        >
          Set Position
        </button>
      </div>

      {/* Quick Actions */}
      <div className="space-y-2">
        <button
          onClick={resetToOrigin}
          className="w-full px-3 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Reset to Origin (0,0,0)
        </button>
      </div>
    </div>
  );
}
