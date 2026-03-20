import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useGraphStore } from '../state/useGraphStore';

export default function ConnectionPreview() {
  const { selectedNode, nodes, theme } = useGraphStore();

  const previewConnection = useMemo(() => {
    if (!selectedNode) return null;

    const selectedNodeData = nodes.find(n => n.id === selectedNode);
    if (!selectedNodeData) return null;

    // Create a preview line from selected node to mouse position
    // This will be updated by the Canvas3D component
    return (
      <mesh>
        <cylinderGeometry args={[0.02, 0.02, 1, 8]} />
        <meshBasicMaterial color={theme.edge} transparent opacity={0.5} />
      </mesh>
    );
  }, [selectedNode, nodes, theme]);

  return previewConnection;
}
