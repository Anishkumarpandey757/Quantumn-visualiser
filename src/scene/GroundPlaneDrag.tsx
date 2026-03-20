import React, { useRef, useState } from 'react';
import { useThree } from '@react-three/fiber';
import { useDrag } from '@use-gesture/react';
import * as THREE from 'three';
import { QNode } from '../types';
import { useGraphStore } from '../state/useGraphStore';

interface GroundPlaneDragProps {
  node: QNode;
  children: React.ReactNode;
}

export default function GroundPlaneDrag({ node, children }: GroundPlaneDragProps) {
  const { setNodePos, snapToGrid } = useGraphStore();
  const { camera, gl, raycaster } = useThree();
  const meshRef = useRef<THREE.Mesh>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Create a ground plane for dragging (like Blender)
  const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const intersectionPoint = new THREE.Vector3();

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

      if (isDragging) {
        // Convert mouse position to normalized device coordinates
        const mouseX = (x / gl.domElement.clientWidth) * 2 - 1;
        const mouseY = -(y / gl.domElement.clientHeight) * 2 + 1;

        // Set up raycaster from camera through mouse position
        raycaster.setFromCamera({ x: mouseX, y: mouseY }, camera);

        // Find intersection with ground plane
        if (raycaster.ray.intersectPlane(groundPlane, intersectionPoint)) {
          // Snap to grid if enabled
          const snappedPos: [number, number, number] = snapToGrid([
            intersectionPoint.x,
            intersectionPoint.y,
            intersectionPoint.z
          ]);
          
          setNodePos(node.id, snappedPos);
        }
      }
    },
    {
      filterTaps: true,
      threshold: 5, // Minimum drag distance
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
