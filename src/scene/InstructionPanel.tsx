import React from 'react';

export default function InstructionPanel() {
  return (
    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg z-10 max-w-xs">
      <h3 className="font-semibold text-gray-800 mb-2">Quick Guide</h3>
      <div className="space-y-1 text-xs text-gray-600">
        <div>🎯 <strong>Add Ball</strong> → Use "Add Balls" panel</div>
        <div>🖱️ <strong>Click ball</strong> → Select it</div>
        <div>🖱️ <strong>Drag ball</strong> → Move on ground plane</div>
        <div>🖱️ <strong>Shift+Click</strong> → Connect balls</div>
        <div>🖱️ <strong>Double-click ball</strong> → Change state</div>
        <div>🖱️ <strong>Double-click connection</strong> → Change gate</div>
        <div>⌨️ <strong>Arrow keys</strong> → Move selected ball</div>
        <div>⌨️ <strong>Shift + Arrow keys</strong> → Fine movement</div>
        <div>⌨️ <strong>Page Up/Down</strong> → Move up/down</div>
        <div>⌨️ <strong>Home</strong> → Move to origin</div>
        <div>⌨️ <strong>Delete</strong> → Remove selected</div>
      </div>
      <div className="mt-3 pt-2 border-t border-gray-200">
        <div className="text-xs text-gray-500">
          <strong>Tip:</strong> Use "Add Balls" panel to create new quantum balls at specific positions.
        </div>
      </div>
    </div>
  );
}
