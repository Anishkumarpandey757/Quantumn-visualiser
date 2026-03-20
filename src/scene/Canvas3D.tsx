import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import { useGraphStore } from "../state/useGraphStore";
import NodeSphere from "./NodeSphere";
import EdgeTube from "./EdgeTube";
import Grid3D from "./Grid3D";
import ConnectionPreview from "./ConnectionPreview";
import KeyboardControls from "./KeyboardControls";
import * as THREE from "three";
import { Html } from "@react-three/drei";

// Connection preview handler
function ConnectionPreviewHandler({ theme }: { theme: { node: string; edge: string } }) {
  const { camera, gl, raycaster, mouse } = useThree();
  const { selectedNode, nodes } = useGraphStore();
  const [previewEnd, setPreviewEnd] = useState<THREE.Vector3 | null>(null);

  useEffect(() => {
    if (!selectedNode) {
      setPreviewEnd(null);
      return;
    }

    const handleMouseMove = (event: MouseEvent) => {
      // Convert mouse position to normalized device coordinates
      const mouseX = (event.clientX / gl.domElement.clientWidth) * 2 - 1;
      const mouseY = -(event.clientY / gl.domElement.clientHeight) * 2 + 1;

      // Set up raycaster
      raycaster.setFromCamera({ x: mouseX, y: mouseY }, camera);

      // Find intersection with ground plane
      const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      const intersectionPoint = new THREE.Vector3();

      if (raycaster.ray.intersectPlane(groundPlane, intersectionPoint)) {
        setPreviewEnd(intersectionPoint);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [selectedNode, camera, gl, raycaster]);

  if (!selectedNode || !previewEnd) return null;

  const selectedNodeData = nodes.find(n => n.id === selectedNode);
  if (!selectedNodeData) return null;

  const startPoint = new THREE.Vector3(...selectedNodeData.pos);
  const direction = new THREE.Vector3().subVectors(previewEnd, startPoint);
  const distance = direction.length();
  const midPoint = new THREE.Vector3().addVectors(startPoint, direction.multiplyScalar(0.5));

  return (
    <mesh position={midPoint} rotation={new THREE.Euler(0, 0, Math.atan2(direction.z, direction.x))}>
      <cylinderGeometry args={[0.02, 0.02, distance, 8]} />
      <meshBasicMaterial color={theme.edge} transparent opacity={0.3} />
    </mesh>
  );
}

// X and Y axis visualization
function AxisVisualization() {
  return (
    <group>
      {/* X-axis (Red) */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 20, 8]} />
        <meshBasicMaterial color="#ff0000" />
      </mesh>
      <mesh position={[10, 0, 0]}>
        <coneGeometry args={[0.1, 0.3, 8]} />
        <meshBasicMaterial color="#ff0000" />
      </mesh>
      
      {/* Y-axis (Green) */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI/2]}>
        <cylinderGeometry args={[0.02, 0.02, 20, 8]} />
        <meshBasicMaterial color="#00ff00" />
      </mesh>
      <mesh position={[0, 10, 0]} rotation={[0, 0, Math.PI/2]}>
        <coneGeometry args={[0.1, 0.3, 8]} />
        <meshBasicMaterial color="#00ff00" />
      </mesh>
      
      {/* Z-axis (Blue) */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 20, 8]} />
        <meshBasicMaterial color="#0000ff" />
      </mesh>
      <mesh position={[0, 0, 10]} rotation={[Math.PI/2, 0, 0]}>
        <coneGeometry args={[0.1, 0.3, 8]} />
        <meshBasicMaterial color="#0000ff" />
      </mesh>
      
      {/* Axis labels */}
      <Html position={[11, 0, 0]}>
        <div className="text-red-600 font-bold text-lg">X</div>
      </Html>
      <Html position={[0, 11, 0]}>
        <div className="text-green-600 font-bold text-lg">Y</div>
      </Html>
      <Html position={[0, 0, 11]}>
        <div className="text-blue-600 font-bold text-lg">Z</div>
      </Html>
    </group>
  );
}

export default function Canvas3D({ 
  showGrid, 
  showLabels, 
  curved,
  snapToGrid,
  theme,
  onCanvasReady
}: { 
  showGrid: boolean;
  showLabels: boolean;
  curved: boolean;
  snapToGrid: boolean;
  theme: { node: string; edge: string };
  onCanvasReady?: (canvas: HTMLCanvasElement) => void;
}) {
  const { 
    nodes, 
    edges, 
    selectedNode, 
    selectNode, 
    connectSelectedTo,
    deleteNode,
    deleteEdge
  } = useGraphStore();

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' && selectedNode) {
        deleteNode(selectedNode);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNode, deleteNode]);

  return (
    <Canvas 
      camera={{ position: [8, 8, 8], fov: 45 }} 
      onCreated={state => onCanvasReady?.(state.gl.domElement)}
    >
      <KeyboardControls />
      <ConnectionPreviewHandler theme={theme} />
      
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 4]} intensity={0.8} />
      <pointLight position={[-5, 5, -5]} intensity={0.3} />
      
      {/* Ground plane for reference */}
      <mesh rotation={[-Math.PI/2, 0, 0]} visible={false}>
        <planeGeometry args={[200, 200]} />
        <meshBasicMaterial />
      </mesh>
      
      {/* X, Y, Z Axis Visualization */}
      <AxisVisualization />
      
      {/* 3D Grid System */}
      <Grid3D showGrid={showGrid} snapToGrid={snapToGrid} theme={theme} />
      
      {/* Legacy grid for reference */}
      {showGrid && <Grid args={[100, 100]} />}
      
      {/* Quantum Nodes */}
      {nodes.map(n => (
        <NodeSphere 
          key={n.id} 
          node={n} 
          showLabel={showLabels}
          onClick={(id, e) => {
            if (e.shiftKey && selectedNode && selectedNode !== id) {
              connectSelectedTo(id);
            } else {
              selectNode(id);
            }
          }} 
        />
      ))}
      
      {/* Quantum Edges */}
      {edges.map(e => (
        <EdgeTube 
          key={e.id} 
          edge={e} 
          curved={curved} 
        />
      ))}
      
      {/* Camera Controls */}
      <OrbitControls 
        makeDefault 
        enableDamping
        dampingFactor={0.05}
        minDistance={2}
        maxDistance={50}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
}
