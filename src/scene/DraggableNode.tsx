import React, { useRef, useState, useCallback } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { useDrag } from '@use-gesture/react';
import * as THREE from 'three';
import { QNode } from '../types';
import { useGraphStore } from '../state/useGraphStore';

interface DraggableNodeProps {
  node: QNode;
  children: React.ReactNode;
}

export default function DraggableNode({ node, children }: DraggableNodeProps) {
  const { setNodePos, snapToGrid, grid } = useGraphStore();
  const { camera, gl, raycaster, mouse } = useThree();
  const meshRef = useRef<THREE.Mesh>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragPlane] = useState(() => new THREE.Plane(new THREE.Vector3(0, 1, 0)));
  const [intersectionPoint] = useState(() => new THREE.Vector3());

  // Update drag plane to be parallel to camera view
  useFrame(() => {
    if (isDragging && meshRef.current) {
      const cameraDirection = new THREE.Vector3();
      camera.getWorldDirection(cameraDirection);
      dragPlane.setFromNormalAndCoplanarPoint(
        cameraDirection,
        new THREE.Vector3(...node.pos)
      );
    }
  });

  const bind = useDrag(
    useCallback(({ first, last, movement: [x, y], event }: any) => {
      event?.stopPropagation();
      
      if (first) {
        setIsDragging(true);
        return;
      }
      
      if (last) {
        setIsDragging(false);
        return;
      }

      if (meshRef.current) {
        // Convert screen coordinates to normalized device coordinates
        const mouseX = (x / gl.domElement.clientWidth) * 2 - 1;
        const mouseY = -(y / gl.domElement.clientHeight) * 2 + 1;
        
        // Set up raycaster
        raycaster.setFromCamera({ x: mouseX, y: mouseY }, camera);
        
        // Find intersection with drag plane
        if (raycaster.ray.intersectPlane(dragPlane, intersectionPoint)) {
          // Apply precise grid snapping
          const snappedPos: [number, number, number] = snapToGrid([
            intersectionPoint.x,
            intersectionPoint.y,
            intersectionPoint.z
          ]);
          
          // Only update if position actually changed (prevents jitter)
          const currentPos = node.pos;
          const distance = Math.sqrt(
            Math.pow(snappedPos[0] - currentPos[0], 2) +
            Math.pow(snappedPos[1] - currentPos[1], 2) +
            Math.pow(snappedPos[2] - currentPos[2], 2)
          );
          
          if (distance > 0.01) { // Minimum movement threshold
            setNodePos(node.id, snappedPos);
          }
        }
      }
    }, [camera, gl, raycaster, dragPlane, intersectionPoint, node.id, node.pos, setNodePos, snapToGrid]),
    {
      filterTaps: true,
      threshold: 5, // Minimum drag distance before starting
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
