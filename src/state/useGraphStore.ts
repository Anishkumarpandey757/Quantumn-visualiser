import { create } from "zustand";
import { GraphState, QNode, QEdge, Position, Grid3D } from "../types";
import { presetModels } from "../data/presetModels";

export const useGraphStore = create<GraphState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNode: undefined,
  selectedEdge: undefined,
  grid: {
    size: [20, 1, 20],
    cellSize: 1,
    cells: new Map(),
    snapToGrid: true
  },
  presetModels: presetModels,
  history: [],
  historyIndex: -1,

  // Node operations
  addNode: (pos: Position) => set(s => {
    const snappedPos = s.snapToGrid(pos);
    const newNode: QNode = {
      id: `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      label: `Q${s.nodes.length + 1}`,
      pos: snappedPos,
      color: '#3b82f6',
      radius: 0.3,
      quantumState: '|0⟩',
      gridPosition: [Math.round(snappedPos[0]), Math.round(snappedPos[1]), Math.round(snappedPos[2])] as [number, number, number]
    };

    // Update grid
    const gridKey = `${newNode.gridPosition![0]},${newNode.gridPosition![1]},${newNode.gridPosition![2]}`;
    const newGrid = new Map(s.grid.cells);
    newGrid.set(gridKey, { isOccupied: true, nodeId: newNode.id });

    const newState = {
      nodes: [...s.nodes, newNode],
      edges: s.edges,
      grid: { ...s.grid, cells: newGrid }
    };

    // Add to history
    s.addToHistory(newState);
    return newState;
  }),

  setNodePos: (id: string, pos: Position) => set(s => {
    const snappedPos = s.snapToGrid(pos);
    const nodeIndex = s.nodes.findIndex(n => n.id === id);
    if (nodeIndex === -1) return s;

    const oldNode = s.nodes[nodeIndex];
    const newNode = { ...oldNode, pos: snappedPos, gridPosition: [Math.round(snappedPos[0]), Math.round(snappedPos[1]), Math.round(snappedPos[2])] as [number, number, number] };

    // Update grid
    const newGrid = new Map(s.grid.cells);
    
    // Remove old position
    if (oldNode.gridPosition) {
      const oldKey = `${oldNode.gridPosition[0]},${oldNode.gridPosition[1]},${oldNode.gridPosition[2]}`;
      newGrid.delete(oldKey);
    }
    
    // Add new position
    const newKey = `${newNode.gridPosition![0]},${newNode.gridPosition![1]},${newNode.gridPosition![2]}`;
    newGrid.set(newKey, { isOccupied: true, nodeId: id });

    const newNodes = [...s.nodes];
    newNodes[nodeIndex] = newNode;

    const newState = {
      nodes: newNodes,
      edges: s.edges,
      grid: { ...s.grid, cells: newGrid }
    };

    s.addToHistory(newState);
    return newState;
  }),

  selectNode: (id: string) => set({ selectedNode: id, selectedEdge: undefined }),
  selectEdge: (id: string) => set({ selectedEdge: id, selectedNode: undefined }),

  setNodeRotation: (id: string, rotation: [number, number, number]) => set(s => ({
    nodes: s.nodes.map(n => n.id === id ? { ...n, rotation } : n)
  })),

  setNodeQuantumState: (id: string, state: QNode['quantumState']) => set(s => ({
    nodes: s.nodes.map(n => n.id === id ? { ...n, quantumState: state } : n)
  })),

  deleteNode: (id: string) => set(s => {
    const nodeToDelete = s.nodes.find(n => n.id === id);
    if (!nodeToDelete) return s;

    // Update grid
    const newGrid = new Map(s.grid.cells);
    if (nodeToDelete.gridPosition) {
      const key = `${nodeToDelete.gridPosition[0]},${nodeToDelete.gridPosition[1]},${nodeToDelete.gridPosition[2]}`;
      newGrid.delete(key);
    }

    const newState = {
      nodes: s.nodes.filter(n => n.id !== id),
      edges: s.edges.filter(e => e.source !== id && e.target !== id),
      selectedNode: s.selectedNode === id ? undefined : s.selectedNode,
      grid: { ...s.grid, cells: newGrid }
    };

    s.addToHistory(newState);
    return newState;
  }),

  // Edge operations
  connectSelectedTo: (targetId: string) => set(s => {
    if (!s.selectedNode || s.selectedNode === targetId) return s;

    const newEdge: QEdge = {
      id: `edge-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      source: s.selectedNode,
      target: targetId,
      quantumGate: 'CNOT'
    };

    const newState = {
      nodes: s.nodes,
      edges: [...s.edges, newEdge],
      selectedNode: undefined
    };

    s.addToHistory(newState);
    return newState;
  }),

  setEdgeQuantumGate: (id: string, gate: QEdge['quantumGate']) => set(s => ({
    edges: s.edges.map(e => e.id === id ? { ...e, quantumGate: gate } : e)
  })),

  deleteEdge: (id: string) => set(s => {
    const newState = {
      nodes: s.nodes,
      edges: s.edges.filter(e => e.id !== id),
      selectedEdge: s.selectedEdge === id ? undefined : s.selectedEdge
    };
    s.addToHistory(newState);
    return newState;
  }),

  // Grid operations
  snapToGrid: (pos: Position): Position => {
    const s = get();
    if (!s.grid.snapToGrid) return pos;
    return [
      Math.round(pos[0] / s.grid.cellSize) * s.grid.cellSize,
      Math.round(pos[1] / s.grid.cellSize) * s.grid.cellSize,
      Math.round(pos[2] / s.grid.cellSize) * s.grid.cellSize
    ];
  },

  // Preset models
  loadPresetModel: (modelId: string) => set(s => {
    const preset = s.presetModels.find(m => m.id === modelId);
    if (!preset) return s;

    // Generate new IDs for nodes and edges to avoid conflicts
    const idMap = new Map<string, string>();
    const newNodes = preset.nodes.map(node => {
      const newId = `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      idMap.set(node.id, newId);
      return { ...node, id: newId };
    });

    const newEdges = preset.edges.map(edge => {
      const newId = `edge-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      return {
        ...edge,
        id: newId,
        source: idMap.get(edge.source) || edge.source,
        target: idMap.get(edge.target) || edge.target
      };
    });

    // Update grid
    const newGrid = new Map();
    newNodes.forEach(node => {
      if (node.gridPosition) {
        const key = `${node.gridPosition[0]},${node.gridPosition[1]},${node.gridPosition[2]}`;
        newGrid.set(key, { isOccupied: true, nodeId: node.id });
      }
    });

    const newState = {
      nodes: newNodes,
      edges: newEdges,
      selectedNode: undefined,
      selectedEdge: undefined,
      grid: { ...s.grid, cells: newGrid }
    };

    s.addToHistory(newState);
    return newState;
  }),

  saveAsPreset: (name: string, description: string, category: 'security' | 'communication' | 'networking' | 'error-correction' | 'attack') => set(s => {
    const newPreset = {
      id: `preset-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name,
      description,
      category,
      nodes: s.nodes,
      edges: s.edges
    };

    return {
      presetModels: [...s.presetModels, newPreset]
    };
  }),

  // Graph operations
  clear: () => set(s => {
    const newState = {
      nodes: [],
      edges: [],
      selectedNode: undefined,
      selectedEdge: undefined,
      grid: { ...s.grid, cells: new Map() }
    };
    s.addToHistory(newState);
    return newState;
  }),

  setGraph: (data: { nodes: QNode[], edges: QEdge[] }) => set(s => {
    const newState = {
      nodes: data.nodes,
      edges: data.edges,
      selectedNode: undefined,
      selectedEdge: undefined
    };
    s.addToHistory(newState);
    return newState;
  }),

  // History operations
  addToHistory: (newState: { nodes: QNode[], edges: QEdge[], selectedNode?: string, selectedEdge?: string, grid?: Grid3D }) => {
    const s = get();
    const historyEntry = {
      nodes: newState.nodes,
      edges: newState.edges,
      selectedNode: newState.selectedNode,
      selectedEdge: newState.selectedEdge,
      grid: newState.grid || s.grid
    };

    // Remove any future history if we're not at the end
    const newHistory = s.history.slice(0, s.historyIndex + 1);
    newHistory.push(historyEntry);

    // Keep only last 50 entries
    if (newHistory.length > 50) {
      newHistory.shift();
    }

    set({
      history: newHistory,
      historyIndex: newHistory.length - 1
    });
  },

  undo: () => set(s => {
    if (s.historyIndex > 0) {
      const prevState = s.history[s.historyIndex - 1];
      return {
        ...prevState,
        historyIndex: s.historyIndex - 1
      };
    }
    return s;
  }),

  redo: () => set(s => {
    if (s.historyIndex < s.history.length - 1) {
      const nextState = s.history[s.historyIndex + 1];
      return {
        ...nextState,
        historyIndex: s.historyIndex + 1
      };
    }
    return s;
  }),

  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1
}));
