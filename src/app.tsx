import React, { useState, useRef, useEffect } from 'react';
import Canvas3D from './scene/Canvas3D';
import { ModelToolbar } from './ui/toolbars/ModelToolbar';
import { NavigationToolbar } from './ui/toolbars/NavigationToolbar';
import { VisualizationToolbar } from './ui/toolbars/VisualizationToolbar';
import { QuantumToolbar } from './ui/toolbars/QuantumToolbar';
import QuantumSimulator from './scene/QuantumSimulator';
import InstructionPanel from './scene/InstructionPanel';
import MeasurementDisplay from './scene/MeasurementDisplay';
import DisplacementInput from './scene/DisplacementInput';
import NodeInsertionPanel from './scene/NodeInsertionPanel';
import PresetModelsPanel from './ui/PresetModelsPanel';
import { useGraphStore } from './state/useGraphStore';

export default function App() {
  const [showSimulator, setShowSimulator] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [curved, setCurved] = useState(false); // Changed to false for straight lines
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [lineWidth, setLineWidth] = useState(0.05);
  const [currentTheme, setCurrentTheme] = useState<'default' | 'orange' | 'purple' | 'green' | 'mint'>('default');
  const [showWelcome, setShowWelcome] = useState(true);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showMeasurements, setShowMeasurements] = useState(true);
  const [showDisplacement, setShowDisplacement] = useState(true);
  const [showNodeInsertion, setShowNodeInsertion] = useState(true);
  const [showPresetModels, setShowPresetModels] = useState(false);
  const [canvasElement, setCanvasElement] = useState<HTMLCanvasElement | null>(null);
  
  const { nodes, addNode } = useGraphStore();

  const themes = {
    default: { node: '#3b82f6', edge: '#1e40af' },
    orange: { node: '#f97316', edge: '#ea580c' },
    purple: { node: '#a855f7', edge: '#9333ea' },
    green: { node: '#22c55e', edge: '#16a34a' },
    mint: { node: '#14b8a6', edge: '#0d9488' }
  };

  // Add sample nodes on first load
  useEffect(() => {
    if (nodes.length === 0) {
      // Add a few sample nodes at different positions
      addNode([0, 0, 0]);
      addNode([3, 0, 0]);
      addNode([0, 0, 3]);
    }
  }, [nodes.length, addNode]);

  const handleCanvasReady = (canvas: HTMLCanvasElement) => {
    setCanvasElement(canvas);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <header>
        <div className="bg-white border-b p-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-800">Quantum Balls 3D Editor</h1>
            <div className="flex items-center gap-2">
              <button onClick={() => setShowInstructions(!showInstructions)} className="px-3 py-2 text-sm bg-gray-500 text-white rounded-lg hover:bg-gray-600">
                {showInstructions ? 'Hide' : 'Show'} Help
              </button>
              <button onClick={() => setShowMeasurements(!showMeasurements)} className="px-3 py-2 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                {showMeasurements ? 'Hide' : 'Show'} Measurements
              </button>
              <button onClick={() => setShowDisplacement(!showDisplacement)} className="px-3 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                {showDisplacement ? 'Hide' : 'Show'} Positioning
              </button>
              <button onClick={() => setShowNodeInsertion(!showNodeInsertion)} className="px-3 py-2 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600">
                {showNodeInsertion ? 'Hide' : 'Show'} Add Balls
              </button>
              <button onClick={() => setShowPresetModels(!showPresetModels)} className="px-3 py-2 text-sm bg-purple-500 text-white rounded-lg hover:bg-purple-600">
                {showPresetModels ? 'Hide' : 'Show'} Preset Models
              </button>
              <button onClick={() => setShowSimulator(!showSimulator)} className="px-3 py-2 text-sm bg-indigo-500 text-white rounded-lg hover:bg-indigo-600">
                {showSimulator ? 'Hide' : 'Show'} Simulator
              </button>
              <ModelToolbar canvasEl={canvasElement} />
            </div>
          </div>
          
          <NavigationToolbar snapToGrid={snapToGrid} setSnapToGrid={setSnapToGrid} />
          <VisualizationToolbar 
            showGrid={showGrid} 
            setShowGrid={setShowGrid}
            showLabels={showLabels}
            setShowLabels={setShowLabels}
            curved={curved}
            setCurved={setCurved}
            lineWidth={lineWidth}
            setLineWidth={setLineWidth}
            currentTheme={currentTheme}
            setCurrentTheme={setCurrentTheme}
          />
        </div>
        <QuantumToolbar />
      </header>
      
      <main className="flex-1 relative flex">
        <div className={`${showSimulator ? 'flex-1' : 'w-full'} relative`}>
          <Canvas3D 
            showGrid={showGrid}
            showLabels={showLabels}
            curved={curved}
            snapToGrid={snapToGrid}
            theme={themes[currentTheme]}
            onCanvasReady={handleCanvasReady}
          />
          {showInstructions && <InstructionPanel />}
          {showNodeInsertion && <NodeInsertionPanel />}
          {showDisplacement && <DisplacementInput />}
          {showMeasurements && <MeasurementDisplay />}
          {showPresetModels && <PresetModelsPanel />}
        </div>
        {showSimulator && (
          <div className="w-80 bg-white border-l p-4 overflow-y-auto">
            <QuantumSimulator />
          </div>
        )}
      </main>
      
      {showWelcome && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md">
            <h2 className="text-xl font-bold mb-4">Welcome to Quantum Balls 3D Editor!</h2>
            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <p>🎯 <strong>Add Balls:</strong> Use the "Add Balls" panel to create quantum balls</p>
              <p>📚 <strong>Preset Models:</strong> Load pre-built quantum protocols (BB84, Teleportation, etc.)</p>
              <p>🖱️ <strong>Select & Move:</strong> Click to select, drag to move balls</p>
              <p>🔗 <strong>Connect:</strong> Select a ball, then Shift+Click another to connect</p>
              <p>⚙️ <strong>Quantum States:</strong> Double-click balls to change quantum states</p>
              <p>🎮 <strong>Keyboard:</strong> Use arrow keys for precise movement</p>
              <p>📐 <strong>Positioning:</strong> Use positioning panel for exact coordinates</p>
            </div>
            <button 
              onClick={() => setShowWelcome(false)}
              className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Get Started!
            </button>
          </div>
        </div>
      )}
      
      <footer className="bg-white border-t p-2 text-center text-xs text-gray-500">
        Quantum Balls 3D Editor - Interactive Quantum Circuit Visualization
      </footer>
    </div>
  );
}
