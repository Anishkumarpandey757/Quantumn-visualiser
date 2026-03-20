import * as THREE from 'three'
import { useState, useMemo, useRef, useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { QNode } from '../types'
import { useGraphStore } from '../state/useGraphStore'
import GroundPlaneDrag from './GroundPlaneDrag'

export default function NodeSphere({ node, showLabel, onClick }: { node: QNode, showLabel: boolean, onClick: (id: string, e: any) => void }) {
  const { selectedNode, setNodeRotation, setNodeQuantumState, nodes } = useGraphStore()
  const [isHovered, setIsHovered] = useState(false)
  const { invalidate } = useThree()
  const meshRef = useRef<THREE.Mesh>(null)

  // Auto-rotation based on quantum state
  const rotationSpeed = useMemo(() => {
    switch (node.quantumState) {
      case '|+⟩': return [0, 0.01, 0]; // Y-axis rotation
      case '|-⟩': return [0, -0.01, 0]; // Reverse Y-axis rotation
      case '|i⟩': return [0.01, 0, 0]; // X-axis rotation
      case '|-i⟩': return [-0.01, 0, 0]; // Reverse X-axis rotation
      default: return [0, 0, 0]; // No rotation for |0⟩ and |1⟩
    }
  }, [node.quantumState])

  // Apply rotation
  useMemo(() => {
    if (meshRef.current && node.rotation) {
      meshRef.current.rotation.set(...node.rotation)
    }
  }, [node.rotation])

  const color = useMemo(() => {
    const base = new THREE.Color(node.color)
    if (selectedNode === node.id) return base.lerp(new THREE.Color("white"), 0.5)
    if (isHovered) return base.lerp(new THREE.Color("white"), 0.2)
    return base
  }, [node.color, selectedNode, node.id, isHovered])

  // Quantum state indicator
  const quantumIndicator = useMemo(() => {
    const stateColors = {
      '|0⟩': '#00ff00', // Green
      '|1⟩': '#ff0000', // Red
      '|+⟩': '#ffff00', // Yellow
      '|-⟩': '#ff00ff', // Magenta
      '|i⟩': '#00ffff', // Cyan
      '|-i⟩': '#ff8800' // Orange
    }
    
    return stateColors[node.quantumState || '|0⟩']
  }, [node.quantumState])

  const handleDoubleClick = (e: any) => {
    e.stopPropagation()
    // Cycle through quantum states
    const states: QNode['quantumState'][] = ['|0⟩', '|1⟩', '|+⟩', '|-⟩', '|i⟩', '|-i⟩']
    const currentIndex = states.indexOf(node.quantumState || '|0⟩')
    const nextIndex = (currentIndex + 1) % states.length
    setNodeQuantumState(node.id, states[nextIndex])
  }

  const handleRightClick = (e: any) => {
    e.stopPropagation()
    // Random rotation
    const randomRotation: [number, number, number] = [
      Math.random() * Math.PI * 2,
      Math.random() * Math.PI * 2,
      Math.random() * Math.PI * 2
    ]
    setNodeRotation(node.id, randomRotation)
  }

  const handleClick = (e: any) => {
    e.stopPropagation()
    onClick(node.id, e)
  }

  const nodeContent = (
    <>
      {/* Main sphere */}
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        onContextMenu={handleRightClick}
        onPointerOver={(e) => {
          e.stopPropagation()
          setIsHovered(true)
          invalidate()
        }}
        onPointerOut={() => {
          setIsHovered(false)
          invalidate()
        }}
      >
        <sphereGeometry args={[node.radius, 32, 32]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Quantum state indicator ring */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI/2, 0, 0]}>
        <ringGeometry args={[node.radius + 0.05, node.radius + 0.1, 32]} />
        <meshBasicMaterial color={quantumIndicator} transparent opacity={0.7} />
      </mesh>

      {/* Selection indicator */}
      {selectedNode === node.id && (
        <mesh position={[0, 0, 0]} rotation={[Math.PI/2, 0, 0]}>
          <ringGeometry args={[node.radius + 0.15, node.radius + 0.2, 32]} />
          <meshBasicMaterial color="white" transparent opacity={0.5} />
        </mesh>
      )}

      {/* Rotation indicator */}
      {node.rotation && (node.rotation[0] !== 0 || node.rotation[1] !== 0 || node.rotation[2] !== 0) && (
        <mesh position={[0, node.radius + 0.1, 0]}>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshBasicMaterial color="orange" />
        </mesh>
      )}

      {/* Labels */}
      {showLabel && (
        <Html distanceFactor={10} position={[0, node.radius + 0.3, 0]}>
          <div className="text-white bg-black/50 rounded-md px-2 py-1 text-xs text-center min-w-[60px]">
            <div>{node.label}</div>
            <div className="text-xs opacity-75">{node.quantumState}</div>
          </div>
        </Html>
      )}

      {/* Instructions on hover */}
      {isHovered && (
        <Html distanceFactor={8} position={[0, -node.radius - 0.5, 0]}>
          <div className="text-white bg-black/70 rounded-md px-2 py-1 text-xs text-center">
            <div>Click: Select</div>
            <div>Drag: Move ball</div>
            <div>Double-click: Change state</div>
            <div>Right-click: Random rotation</div>
          </div>
        </Html>
      )}
    </>
  );

  return (
    <GroundPlaneDrag node={node}>
      {nodeContent}
    </GroundPlaneDrag>
  );
}
