export type NodeId = string;
export type EdgeId = string;

export interface QNode {
  id: NodeId;
  label: string;
  pos: [number, number, number];
  color: string;      // node color
  radius: number;     // sphere size
  rotation?: [number, number, number]; // rotation in radians
  quantumState?: '|0⟩' | '|1⟩' | '|+⟩' | '|-⟩' | '|i⟩' | '|-i⟩'; // quantum state
  isSelected?: boolean;
  isHovered?: boolean;
  gridPosition?: [number, number, number]; // grid-aligned position
}

export interface QEdge {
  id: EdgeId;
  source: NodeId;  // Changed from 'from' to 'source'
  target: NodeId;  // Changed from 'to' to 'target'
  color?: string;      // link color (made optional)
  curvature?: number; // 0 = straight, >0 = curve
  width?: number;
  quantumGate?: 'H' | 'X' | 'Y' | 'Z' | 'CNOT' | 'SWAP' | 'Phase' | 'Bell'; // quantum gate type
  phase?: number;     // phase angle for quantum gates
}

export type Position = [number, number, number];
export type Node = QNode;
export type Edge = QEdge;

// Grid system types
export interface GridCell {
  position?: [number, number, number]; // Made optional
  isOccupied: boolean;
  nodeId?: string;
}

export interface Grid3D {
  size: [number, number, number];
  cellSize: number;
  cells: Map<string, GridCell>;
  snapToGrid: boolean;
}

// Quantum circuit types
export interface QuantumCircuit {
  nodes: QNode[];
  edges: QEdge[];
  grid: Grid3D;
  selectedNode?: string;
  selectedEdge?: string;
}

interface GraphData {
  nodes: Node[]
  edges: Edge[]
}

export interface PresetModel {
  id: string;
  name: string;
  description: string;
  category: 'security' | 'communication' | 'networking' | 'error-correction' | 'attack';
  nodes: QNode[];
  edges: QEdge[];
  thumbnail?: string;
}

export interface GraphState extends GraphData {
  selectedNode?: string
  selectedEdge?: string
  grid: Grid3D
  presetModels: PresetModel[]
  history: GraphData[]
  historyIndex: number
  addNode: (pos: Position) => void
  selectNode: (id: string) => void
  selectEdge: (id: string) => void
  connectSelectedTo: (targetId: string) => void
  setNodePos: (id: string, pos: Position) => void
  setNodeRotation: (id: string, rotation: [number, number, number]) => void
  setNodeQuantumState: (id: string, state: QNode['quantumState']) => void
  setEdgeQuantumGate: (id: string, gate: QEdge['quantumGate']) => void
  deleteNode: (id: string) => void
  deleteEdge: (id: string) => void
  clear: () => void
  setGraph: (data: GraphData) => void
  snapToGrid: (pos: Position) => Position
  undo: () => void
  redo: () => void
  canUndo: () => boolean
  canRedo: () => boolean
  loadPresetModel: (modelId: string) => void
  saveAsPreset: (name: string, description: string, category: PresetModel['category']) => void
  addToHistory: (newState: { nodes: QNode[], edges: QEdge[], selectedNode?: string, selectedEdge?: string, grid?: Grid3D }) => void
}
