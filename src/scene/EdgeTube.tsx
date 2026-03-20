import * as THREE from 'three'
import { useMemo, useState } from 'react'
import { Html } from '@react-three/drei'
import { useGraphStore } from '../state/useGraphStore'
import { QEdge } from '../types'

export default function EdgeTube({ edge, curved }: { edge: QEdge, curved: boolean }) {
  const { nodes, selectedEdge, setEdgeQuantumGate, selectEdge } = useGraphStore()
  const [isHovered, setIsHovered] = useState(false)
  
  const fromNode = nodes.find(n => n.id === edge.source)
  const toNode = nodes.find(n => n.id === edge.target)

  const path = useMemo(() => {
    if (!fromNode || !toNode) return new THREE.CatmullRomCurve3([])
    
    const p1 = new THREE.Vector3(...fromNode.pos)
    const p2 = new THREE.Vector3(...toNode.pos)

    if (curved) {
      // Very subtle curve - almost straight
      const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5)
      const distance = p1.distanceTo(p2)
      const curveIntensity = Math.min(distance * 0.05, 0.3) // Very small curve
      const binormal = new THREE.Vector3(0, 1, 0)
      const offset = binormal.clone().multiplyScalar(curveIntensity)
      mid.add(offset)
      return new THREE.CatmullRomCurve3([p1, mid, p2])
    } else {
      // Straight line
      return new THREE.CatmullRomCurve3([p1, p2])
    }
  }, [fromNode, toNode, curved])

  // Quantum gate styling with smoother colors
  const gateStyle = useMemo(() => {
    const gateStyles = {
      'H': { color: '#ff6b6b', width: 0.06, dash: true, opacity: 0.8 },
      'X': { color: '#4ecdc4', width: 0.06, dash: false, opacity: 0.9 },
      'Y': { color: '#45b7d1', width: 0.06, dash: false, opacity: 0.9 },
      'Z': { color: '#96ceb4', width: 0.06, dash: false, opacity: 0.9 },
      'CNOT': { color: '#feca57', width: 0.08, dash: false, opacity: 1.0 },
      'SWAP': { color: '#ff9ff3', width: 0.08, dash: true, opacity: 0.8 },
      'Phase': { color: '#54a0ff', width: 0.05, dash: true, opacity: 0.7 },
      'Bell': { color: '#a55eea', width: 0.09, dash: true, opacity: 0.9 }
    }
    
    return gateStyles[edge.quantumGate || 'CNOT'] || gateStyles['CNOT']
  }, [edge.quantumGate])

  const handleDoubleClick = (e: any) => {
    e.stopPropagation()
    // Cycle through quantum gates
    const gates: QEdge['quantumGate'][] = ['H', 'X', 'Y', 'Z', 'CNOT', 'SWAP', 'Phase', 'Bell']
    const currentIndex = gates.indexOf(edge.quantumGate || 'CNOT')
    const nextIndex = (currentIndex + 1) % gates.length
    setEdgeQuantumGate(edge.id, gates[nextIndex])
  }

  const handleClick = (e: any) => {
    e.stopPropagation()
    selectEdge(edge.id)
  }

  if (!fromNode || !toNode) return null

  return (
    <group>
      {/* Main tube with improved material */}
      <mesh
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        onPointerOver={(e) => {
          e.stopPropagation()
          setIsHovered(true)
        }}
        onPointerOut={() => {
          setIsHovered(false)
        }}
      >
        <tubeGeometry args={[path, 64, gateStyle.width, 8, false]} />
        <meshStandardMaterial 
          color={selectedEdge === edge.id ? '#ffffff' : gateStyle.color} 
          transparent 
          opacity={isHovered ? gateStyle.opacity + 0.1 : gateStyle.opacity}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Dashed effect for certain gates */}
      {gateStyle.dash && (
        <mesh>
          <tubeGeometry args={[path, 64, gateStyle.width * 0.4, 8, false]} />
          <meshStandardMaterial 
            color={gateStyle.color} 
            transparent 
            opacity={0.2}
            roughness={0.5}
          />
        </mesh>
      )}

      {/* Connection endpoints with smooth spheres */}
      <mesh position={path.getPointAt(0)}>
        <sphereGeometry args={[gateStyle.width * 0.8, 16, 16]} />
        <meshStandardMaterial 
          color={gateStyle.color} 
          transparent 
          opacity={0.8}
          roughness={0.2}
        />
      </mesh>
      <mesh position={path.getPointAt(1)}>
        <sphereGeometry args={[gateStyle.width * 0.8, 16, 16]} />
        <meshStandardMaterial 
          color={gateStyle.color} 
          transparent 
          opacity={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Gate label with better positioning */}
      <Html position={path.getPointAt(0.5)}>
        <div className={`text-white rounded-md px-2 py-1 text-xs text-center font-medium transition-all ${
          selectedEdge === edge.id ? 'bg-blue-600 shadow-lg' : 'bg-black/70'
        }`}>
          {edge.quantumGate}
        </div>
      </Html>

      {/* Selection indicator with glow effect */}
      {selectedEdge === edge.id && (
        <mesh>
          <tubeGeometry args={[path, 64, gateStyle.width + 0.03, 8, false]} />
          <meshBasicMaterial 
            color="white" 
            transparent 
            opacity={0.4}
          />
        </mesh>
      )}

      {/* Hover instructions */}
      {isHovered && (
        <Html position={path.getPointAt(0.3)}>
          <div className="text-white bg-black/80 rounded-md px-2 py-1 text-xs text-center backdrop-blur-sm">
            <div>Click: Select</div>
            <div>Double-click: Change gate</div>
          </div>
        </Html>
      )}
    </group>
  )
}
