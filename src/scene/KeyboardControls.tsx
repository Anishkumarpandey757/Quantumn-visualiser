import React, { useEffect } from 'react';
import { useGraphStore } from '../state/useGraphStore';

export default function KeyboardControls() {
  const { selectedNode, nodes, setNodePos, snapToGrid } = useGraphStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedNode) return;

      const selectedNodeData = nodes.find(n => n.id === selectedNode);
      if (!selectedNodeData) return;

      const currentPos = [...selectedNodeData.pos] as [number, number, number];
      let newPos: [number, number, number] = [...currentPos];
      let moved = false;

      // Movement step size
      const step = e.shiftKey ? 0.1 : 1.0; // Shift for fine movement

      switch (e.key) {
        case 'ArrowUp':
          newPos[2] -= step; // Move forward (negative Z)
          moved = true;
          break;
        case 'ArrowDown':
          newPos[2] += step; // Move backward (positive Z)
          moved = true;
          break;
        case 'ArrowLeft':
          newPos[0] -= step; // Move left (negative X)
          moved = true;
          break;
        case 'ArrowRight':
          newPos[0] += step; // Move right (positive X)
          moved = true;
          break;
        case 'PageUp':
          newPos[1] += step; // Move up (positive Y)
          moved = true;
          break;
        case 'PageDown':
          newPos[1] -= step; // Move down (negative Y)
          moved = true;
          break;
        case 'Home':
          // Move to origin
          newPos = [0, 0, 0];
          moved = true;
          break;
        case 'End':
          // Move to center of grid
          newPos = [0, 0, 0];
          moved = true;
          break;
        case 'Delete':
          // Delete node (handled by Canvas3D)
          break;
      }

      if (moved) {
        e.preventDefault();
        // Snap to grid if enabled
        const snappedPos = snapToGrid(newPos);
        setNodePos(selectedNode, snappedPos);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNode, nodes, setNodePos, snapToGrid]);

  return null; // This component doesn't render anything
}
