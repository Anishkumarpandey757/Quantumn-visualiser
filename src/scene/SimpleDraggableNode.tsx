import React, { useRef, useState } from 'react';
import { useThree } from '@react-three/fiber';
import { useDrag } from '@use-gesture/react';
import * as THREE from 'three';
import { QNode } from '../types';
import { useGraphStore } from '../state/useGraphStore';

interface SimpleDraggableNodeProps {
  node: QNode;
  children: React.ReactNode;
}

export default function SimpleDraggableNode({ node, children }: SimpleDraggableNodeProps) {
  const { setNodePos, snapToGrid } = useGraphStore();
  const { camera, gl } = useThree();
  const meshRef = useRef<THREE.Mesh>(null);
  const [isDragging, setIsDragging] = useState(false);

  const bind = useDrag(
    ({ first, last, movement: [x, y], event }: any) => {
      event?.stopPropagation();
      
      if (first) {
        setIsDragging(true);
        return;
      }
      
      if (last) {
        setIsDragging(false);
        return;
      }

      if (meshRef.current && isDragging) {
        // Simple approach: move based on mouse movement relative to camera
        const sensitivity = 0.01; // Adjust this for drag sensitivity
        
        // Get camera's right and up vectors for movement
        const cameraRight = new THREE.Vector3();
        const cameraUp = new THREE.Vector3();
        camera.getWorldDirection(cameraRight);
        cameraRight.cross(camera.up).normalize();
        cameraUp.copy(camera.up);

        // Calculate movement in world space
        const moveX = -x * sensitivity * cameraRight;
        const moveY = y * sensitivity * cameraUp;
        
        // Apply movement to current position
        const currentPos = new THREE.Vector3(...node.pos);
        const newPos = currentPos.add(moveX).add(moveY);
        
        // Snap to grid if enabled
        const snappedPos: [number, number, number] = snapToGrid([newPos.x, newPos.y, newPos.z]);
        setNodePos(node.id, snappedPos);
      }
    },
    {
      filterTaps: true,
      threshold: 3, // Minimum drag distance
    }
  );

  return (
    <group ref={meshRef} position={node.pos}>
      <mesh {...bind()}>
        {children}
      </mesh>
    </group>
  );
}
