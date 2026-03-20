import React from 'react';
import { useGraphStore } from '../../state/useGraphStore';

// Common button component
const ToolbarButton = ({ active, icon, title, onClick }: { 
  active?: boolean;
  icon: string;
  title: string;
  onClick?: () => void;
}) => (
  <button
    className={`p-2 rounded hover:bg-gray-100 ${active ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}`}
    title={title}
    onClick={onClick}
  >
    <span className="sr-only">{title}</span>
    <i className={`fas ${icon} w-5 h-5`} />
  </button>
);

export function NavigationToolbar({ 
  snapToGrid, 
  setSnapToGrid 
}: { 
  snapToGrid: boolean; 
  setSnapToGrid: (value: boolean) => void; 
}) {
  const { canUndo, canRedo, undo, redo } = useGraphStore();

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center border rounded-lg bg-white shadow-sm">
        <ToolbarButton
          active={true}
          icon="fa-mouse-pointer"
          title="Selection Tool (V)"
        />
        <ToolbarButton
          icon="fa-arrows-alt"
          title="Pan Tool (H)"
        />
        <ToolbarButton
          active={snapToGrid}
          icon="fa-magnet"
          title="Snap to Grid (G)"
          onClick={() => setSnapToGrid(!snapToGrid)}
        />
      </div>

      <div className="w-px h-6 bg-gray-300 mx-2" />

      <div className="flex items-center border rounded-lg bg-white shadow-sm">
        <ToolbarButton
          icon="fa-undo"
          title="Undo (Ctrl+Z)"
          onClick={undo}
          active={canUndo()}
        />
        <ToolbarButton
          icon="fa-redo"
          title="Redo (Ctrl+Y)"
          onClick={redo}
          active={canRedo()}
        />
      </div>

      <div className="w-px h-6 bg-gray-300 mx-2" />

      <div className="flex items-center border rounded-lg bg-white shadow-sm">
        <ToolbarButton
          icon="fa-search-minus"
          title="Zoom Out"
        />
        <ToolbarButton
          icon="fa-expand"
          title="Fit to View"
        />
        <ToolbarButton
          icon="fa-search-plus"
          title="Zoom In"
        />
      </div>
    </div>
  );
}
