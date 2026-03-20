import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useGraphStore } from '../state/useGraphStore';

interface Grid3DProps {
  showGrid: boolean;
  snapToGrid: boolean;
  theme: { node: string; edge: string };
}

export default function Grid3D({ showGrid, snapToGrid, theme }: Grid3DProps) {
  const { grid, nodes } = useGraphStore();

  // Generate grid cells
  const gridCells = useMemo(() => {
    if (!showGrid) return [];
    
    const cells: JSX.Element[] = [];
    const [sizeX, sizeY, sizeZ] = grid.size;
    const cellSize = grid.cellSize;
    
    // Create grid lines
    for (let x = -sizeX/2; x <= sizeX/2; x += cellSize) {
      for (let z = -sizeZ/2; z <= sizeZ/2; z += cellSize) {
        const key = `${x},0,${z}`;
        const isOccupied = grid.cells.has(key);
        const nodeAtCell = nodes.find(n => 
          n.gridPosition && 
          Math.abs(n.gridPosition[0] - x) < 0.1 && 
          Math.abs(n.gridPosition[2] - z) < 0.1
        );
        
        cells.push(
          <mesh key={key} position={[x, 0, z]}>
            <boxGeometry args={[cellSize * 0.9, 0.05, cellSize * 0.9]} />
            <meshStandardMaterial 
              color={isOccupied ? theme.node : '#2a2a2a'} 
              transparent 
              opacity={isOccupied ? 0.3 : 0.1}
              wireframe={!isOccupied}
            />
          </mesh>
        );
      }
    }
    
    return cells;
  }, [showGrid, grid, nodes, theme]);

  // Grid lines
  const gridLines = useMemo(() => {
    if (!showGrid) return [];
    
    const lines: JSX.Element[] = [];
    const [sizeX, sizeY, sizeZ] = grid.size;
    const cellSize = grid.cellSize;
    
    // X-axis lines
    for (let z = -sizeZ/2; z <= sizeZ/2; z += cellSize) {
      lines.push(
        <line key={`x-${z}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([-sizeX/2, 0, z, sizeX/2, 0, z])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#444" transparent opacity={0.3} />
        </line>
      );
    }
    
    // Z-axis lines
    for (let x = -sizeX/2; x <= sizeX/2; x += cellSize) {
      lines.push(
        <line key={`z-${x}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([x, 0, -sizeZ/2, x, 0, sizeZ/2])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#444" transparent opacity={0.3} />
        </line>
      );
    }
    
    return lines;
  }, [showGrid, grid]);

  if (!showGrid) return null;

  return (
    <group>
      {gridLines}
      {gridCells}
    </group>
  );
}
