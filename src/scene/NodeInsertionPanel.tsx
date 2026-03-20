import React, { useState } from 'react';
import { useGraphStore } from '../state/useGraphStore';

export default function NodeInsertionPanel() {
  const { addNode, snapToGrid } = useGraphStore();
  const [isInserting, setIsInserting] = useState(false);
  const [insertPosition, setInsertPosition] = useState({ x: 0, y: 0, z: 0 });

  const handleAddNode = () => {
    // Start insertion mode
    setIsInserting(true);
    
    // Add node at origin first
    const snappedPos: [number, number, number] = snapToGrid([0, 0, 0]);
    addNode(snappedPos);
  };

  const handleAddNodeAtPosition = () => {
    const snappedPos: [number, number, number] = snapToGrid([
      insertPosition.x,
      insertPosition.y,
      insertPosition.z
    ]);
    addNode(snappedPos);
    setIsInserting(false);
    setInsertPosition({ x: 0, y: 0, z: 0 });
  };

  const handleCancelInsertion = () => {
    setIsInserting(false);
    setInsertPosition({ x: 0, y: 0, z: 0 });
  };

  return (
    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg z-10 w-64">
      <h3 className="font-semibold text-gray-800 mb-3">Add Quantum Ball</h3>
      
      {!isInserting ? (
        <div className="space-y-3">
          <button
            onClick={handleAddNode}
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            ➕ Add Ball at Origin (0,0,0)
          </button>
          
          <div className="text-xs text-gray-600">
            <p>• Click to add a ball at the center</p>
            <p>• Use positioning panel to move it</p>
            <p>• Or drag the ball to desired location</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-sm text-gray-700 mb-2">
            Enter position for new ball:
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <label className="text-xs text-red-600 w-4">X:</label>
              <input
                type="number"
                step="0.1"
                value={insertPosition.x}
                onChange={(e) => setInsertPosition(prev => ({ ...prev, x: parseFloat(e.target.value) || 0 }))}
                className="flex-1 px-2 py-1 text-xs border rounded bg-white/50"
                placeholder="0.0"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-green-600 w-4">Y:</label>
              <input
                type="number"
                step="0.1"
                value={insertPosition.y}
                onChange={(e) => setInsertPosition(prev => ({ ...prev, y: parseFloat(e.target.value) || 0 }))}
                className="flex-1 px-2 py-1 text-xs border rounded bg-white/50"
                placeholder="0.0"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-blue-600 w-4">Z:</label>
              <input
                type="number"
                step="0.1"
                value={insertPosition.z}
                onChange={(e) => setInsertPosition(prev => ({ ...prev, z: parseFloat(e.target.value) || 0 }))}
                className="flex-1 px-2 py-1 text-xs border rounded bg-white/50"
                placeholder="0.0"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleAddNodeAtPosition}
              className="flex-1 px-3 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600"
            >
              Add at Position
            </button>
            <button
              onClick={handleCancelInsertion}
              className="flex-1 px-3 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
