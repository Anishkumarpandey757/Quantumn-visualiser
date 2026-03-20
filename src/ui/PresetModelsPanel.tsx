import React, { useState } from 'react';
import { useGraphStore } from '../state/useGraphStore';

const categoryColors = {
  security: 'bg-blue-100 text-blue-800',
  communication: 'bg-green-100 text-green-800',
  networking: 'bg-purple-100 text-purple-800',
  'error-correction': 'bg-orange-100 text-orange-800',
  attack: 'bg-red-100 text-red-800'
};

const categoryIcons = {
  security: '🔐',
  communication: '📡',
  networking: '🌐',
  'error-correction': '🛡️',
  attack: '⚔️'
};

export default function PresetModelsPanel() {
  const { presetModels, loadPresetModel } = useGraphStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showPanel, setShowPanel] = useState(true);

  const categories = ['all', ...Array.from(new Set(presetModels.map(m => m.category)))];
  
  const filteredModels = selectedCategory === 'all' 
    ? presetModels 
    : presetModels.filter(m => m.category === selectedCategory);

  const handleLoadModel = (modelId: string) => {
    loadPresetModel(modelId);
  };

  if (!showPanel) {
    return (
      <button
        onClick={() => setShowPanel(true)}
        className="fixed top-4 left-4 z-50 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 shadow-lg"
      >
        📚 Show Preset Models
      </button>
    );
  }

  return (
    <div className="fixed top-4 left-4 z-50 w-80 max-h-96 bg-white/95 backdrop-blur-sm rounded-lg shadow-xl border">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-800">Preset Quantum Models</h3>
          <button
            onClick={() => setShowPanel(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        
        {/* Category Filter */}
        <div className="mt-3 flex flex-wrap gap-1">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-2 py-1 text-xs rounded-full ${
                selectedCategory === category
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category === 'all' ? 'All' : category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 max-h-80 overflow-y-auto">
        {filteredModels.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No models found for this category
          </div>
        ) : (
          <div className="space-y-3">
            {filteredModels.map(model => (
              <div
                key={model.id}
                className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{categoryIcons[model.category]}</span>
                      <h4 className="font-medium text-gray-800">{model.name}</h4>
                      <span className={`px-2 py-0.5 text-xs rounded-full ${categoryColors[model.category]}`}>
                        {model.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{model.description}</p>
                    <div className="text-xs text-gray-500">
                      {model.nodes.length} nodes • {model.edges.length} connections
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => handleLoadModel(model.id)}
                  className="mt-2 w-full px-3 py-1.5 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                >
                  Load Model
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="text-xs text-gray-600">
          <p>💡 <strong>Tip:</strong> Load a preset model to see how quantum protocols work</p>
          <p>🎯 <strong>Customize:</strong> Modify nodes and connections after loading</p>
        </div>
      </div>
    </div>
  );
}
