# Quantum Balls Editor

A 3D quantum circuit editor inspired by the Microsoft Research Bio Model Analyzer, featuring interactive quantum balls and connectors with real-time visualization and simulation capabilities.

## Features

### 🎯 3D Editable Grid System
- **Snap-to-Grid**: Nodes automatically snap to a 3D grid for precise positioning
- **Visual Grid**: Toggle grid visibility with real-time feedback
- **Grid Cells**: Visual indicators for occupied and available positions
- **Keyboard Navigation**: Use arrow keys to move selected nodes

### ⚛️ Quantum States & Gates
- **Quantum States**: |0⟩, |1⟩, |+⟩, |-⟩, |i⟩, |-i⟩ with visual indicators
- **Quantum Gates**: H, X, Y, Z, CNOT, SWAP, Phase gates
- **State Cycling**: Double-click nodes to cycle through quantum states
- **Gate Cycling**: Double-click edges to cycle through quantum gates
- **Visual Feedback**: Color-coded states and gates with rotation animations

### 🎨 Enhanced 3D Visualization
- **Rotating Nodes**: Quantum states with different rotation patterns
- **Curved Connections**: Toggle between straight and curved quantum gates
- **Theme System**: Multiple color themes (Default, Orange, Purple, Green, Mint)
- **Selection Indicators**: Visual feedback for selected nodes and edges
- **Hover Effects**: Interactive tooltips and instructions

### 🛠️ Interactive Tools
- **Drag & Drop**: Move nodes by dragging in 3D space
- **Multi-Selection**: Shift+click to connect nodes
- **Delete Operations**: Remove nodes and edges with confirmation
- **Undo/Redo**: Full history support for all operations
- **Keyboard Shortcuts**: Comprehensive keyboard navigation

### 🔬 Quantum Simulator
- **Circuit Simulation**: Run quantum circuits and see results
- **State Evolution**: Track quantum state changes through the circuit
- **Probability Display**: Show measurement probabilities
- **Real-time Results**: Instant feedback on circuit execution

### 📁 File Operations
- **Import/Export**: Save and load quantum circuit designs
- **Image Export**: Save 3D visualizations as PNG images
- **JSON Format**: Standard format for circuit sharing

## Getting Started

### Installation
```bash
npm install
npm run dev
```

### Basic Usage

1. **Adding Nodes**: Click anywhere in the 3D space to add quantum balls
2. **Connecting Nodes**: Select a node, then Shift+click another node to connect
3. **Changing States**: Double-click a node to cycle through quantum states
4. **Changing Gates**: Double-click an edge to cycle through quantum gates
5. **Moving Nodes**: Drag nodes or use arrow keys to move selected nodes
6. **Running Simulation**: Click "Show Simulator" to open the quantum simulator panel

### Keyboard Shortcuts

- **Arrow Keys**: Move selected node
- **Page Up/Down**: Move selected node vertically
- **Delete**: Remove selected node or edge
- **Ctrl+Z**: Undo
- **Ctrl+Y**: Redo
- **G**: Toggle snap to grid

### Mouse Controls

- **Left Click**: Select node/edge
- **Double Click**: Cycle through states/gates
- **Right Click**: Random rotation
- **Shift + Click**: Connect nodes
- **Drag**: Move nodes in 3D space

## Quantum States

| State | Description | Visual Indicator |
|-------|-------------|------------------|
| |0⟩ | Ground state | Green ring, no rotation |
| |1⟩ | Excited state | Red ring, no rotation |
| |+⟩ | Superposition | Yellow ring, Y-axis rotation |
| |-⟩ | Anti-superposition | Magenta ring, reverse Y-axis rotation |
| |i⟩ | Complex superposition | Cyan ring, X-axis rotation |
| |-i⟩ | Anti-complex superposition | Orange ring, reverse X-axis rotation |

## Quantum Gates

| Gate | Description | Visual Style |
|------|-------------|--------------|
| H | Hadamard | Red, dashed |
| X | Pauli-X (NOT) | Cyan, solid |
| Y | Pauli-Y | Blue, solid |
| Z | Pauli-Z | Green, solid |
| CNOT | Controlled-NOT | Yellow, solid |
| SWAP | Swap | Pink, dashed |
| Phase | Phase | Blue, dashed |

## Architecture

### Core Components
- **Canvas3D**: Main 3D rendering canvas with Three.js
- **Grid3D**: 3D grid system with visual feedback
- **NodeSphere**: Interactive quantum ball components
- **EdgeTube**: Quantum gate connection visualization
- **QuantumSimulator**: Circuit simulation engine

### State Management
- **useGraphStore**: Zustand-based state management
- **Grid System**: 3D grid with cell tracking
- **History**: Undo/redo functionality
- **Selection**: Node and edge selection management

### File Structure
```
src/
├── app.tsx                 # Main application component
├── scene/                  # 3D scene components
│   ├── Canvas3D.tsx       # Main 3D canvas
│   ├── Grid3D.tsx         # 3D grid system
│   ├── NodeSphere.tsx     # Quantum ball component
│   ├── EdgeTube.tsx       # Quantum gate component
│   └── QuantumSimulator.tsx # Circuit simulator
├── state/
│   └── useGraphStore.ts   # State management
├── ui/toolbars/           # UI toolbar components
└── types.ts              # TypeScript type definitions
```

## Technologies Used

- **React 18**: Modern React with hooks
- **Three.js**: 3D graphics and rendering
- **React Three Fiber**: React bindings for Three.js
- **Zustand**: Lightweight state management
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling

## Inspiration

This project is inspired by the [Microsoft Research Bio Model Analyzer](https://biomodelanalyzer.org/), a tool for analyzing biological systems. The Quantum Balls Editor extends this concept to quantum computing, providing an intuitive 3D interface for designing and simulating quantum circuits.

## License

MIT License - see LICENSE file for details.

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

# Quantumn-visualiser
