import React, { useState } from 'react';
import { useGraphStore } from '../state/useGraphStore';
import { downloadJSON, savePNG } from '../utils/exporters';

// A simple button component
const Button = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button {...props} className="toolbar-btn" />
);

// A checkbox component
const Checkbox = ({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label className="flex items-center gap-1">
    <input type="checkbox" {...props} />
    {label}
  </label>
);

export default function Toolbar({
  showGrid, setShowGrid,
  showLabels, setShowLabels,
  curved, setCurved,
  canvasEl,
}: {
  showGrid: boolean;
  setShowGrid: (v: boolean) => void;
  showLabels: boolean;
  setShowLabels: (v: boolean) => void;
  curved: boolean;
  setCurved: (v: boolean) => void;
  canvasEl?: HTMLCanvasElement | null;
}) {
  const { nodes, edges, clear: clearGraph, setGraph, undo, redo, canUndo, canRedo } = useGraphStore();

  const handleExport = () => downloadJSON({ nodes, edges });
  const handleSavePNG = () => canvasEl && savePNG(canvasEl);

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
        }
      }
    };
    input.click();
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Button onClick={clearGraph}>New</Button>
      <Button onClick={handleImport}>Import</Button>
      <Button onClick={handleExport}>Export</Button>
      <Button onClick={handleSavePNG}>Save Image</Button>

      <span className="mx-2">|</span>

      <Button onClick={undo} disabled={!canUndo()}>Undo</Button>
      <Button onClick={redo} disabled={!canRedo()}>Redo</Button>

      <span className="mx-2">|</span>

      <Checkbox label="Grid" checked={showGrid} onChange={e => setShowGrid(e.target.checked)} />
      <Checkbox label="Labels" checked={showLabels} onChange={e => setShowLabels(e.target.checked)} />
      <Checkbox label="Curved" checked={curved} onChange={e => setCurved(e.target.checked)} />
    </div>
  );
}
