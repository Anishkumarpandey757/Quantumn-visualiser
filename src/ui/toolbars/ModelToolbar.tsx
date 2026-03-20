import React from 'react';
import { useGraphStore } from '../../state/useGraphStore';
import { downloadJSON, savePNG } from '../../utils/exporters';

// Common button component
const ToolbarButton = ({ icon, title, onClick }: {
  icon: string;
  title: string;
  onClick?: () => void;
}) => (
  <button
    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg"
    title={title}
    onClick={onClick}
  >
    <i className={`fas ${icon} w-4 h-4`} />
    <span>{title}</span>
  </button>
);

export function ModelToolbar({ canvasEl }: { canvasEl?: HTMLCanvasElement | null }) {
  const { nodes, edges, clear: clearGraph, setGraph } = useGraphStore();

  const handleNew = () => {
    if (confirm('Create new model? This will clear the current graph.')) {
      clearGraph();
    }
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const text = await file.text();
        try {
          const data = JSON.parse(text);
          if (data.nodes && data.edges) {
            setGraph(data);
          }
        } catch (err) {
          console.error("Failed to parse JSON", err);
          alert('Invalid file format');
        }
      }
    };
    input.click();
  };

  const handleExport = () => {
    downloadJSON({ nodes, edges }, 'quantum-model.json');
  };

  const handleSaveImage = () => {
    if (canvasEl) {
      savePNG(canvasEl, 'quantum-model.png');
    }
  };

  return (
    <div className="flex items-center gap-2">
      <ToolbarButton
        icon="fa-file"
        title="New"
        onClick={handleNew}
      />
      <ToolbarButton
        icon="fa-folder-open"
        title="Import"
        onClick={handleImport}
      />
      <ToolbarButton
        icon="fa-save"
        title="Export"
        onClick={handleExport}
      />
      <ToolbarButton
        icon="fa-image"
        title="Save Image"
        onClick={handleSaveImage}
      />
    </div>
  );
}
