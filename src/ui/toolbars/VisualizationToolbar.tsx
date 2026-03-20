import React from 'react';
import { useGraphStore } from '../../state/useGraphStore';

// Common toggle button component
const ToggleButton = ({ checked, label, onChange }: {
  checked: boolean;
  label: string;
  onChange: (checked: boolean) => void;
}) => (
  <label className="flex items-center gap-2 cursor-pointer group">
    <input
      type="checkbox"
      className="sr-only peer"
      checked={checked}
      onChange={e => onChange(e.target.checked)}
    />
    <div className="w-9 h-5 bg-gray-200 peer-checked:bg-blue-600 rounded-full peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all relative" />
    <span className="text-sm text-gray-700 group-hover:text-gray-900">{label}</span>
  </label>
);

// Theme button component
const ThemeButton = ({ theme, active, onClick }: {
  theme: 'default' | 'orange' | 'purple' | 'green' | 'mint';
  active: boolean;
  onClick: () => void;
}) => {
  const colors = {
    default: ['bg-emerald-400', 'bg-blue-400'],
    orange: ['bg-amber-400', 'bg-orange-400'],
    purple: ['bg-purple-400', 'bg-violet-500'],
    green: ['bg-emerald-400', 'bg-emerald-600'],
    mint: ['bg-teal-300', 'bg-cyan-400'],
  };

  const [nodeColor, edgeColor] = colors[theme];

  return (
    <button
      className={`p-1 rounded-lg ${active ? 'ring-2 ring-blue-500 ring-offset-2' : 'hover:ring-2 hover:ring-gray-300 hover:ring-offset-2'}`}
      onClick={onClick}
      title={`${theme.charAt(0).toUpperCase()}${theme.slice(1)} Theme`}
    >
      <div className="w-8 h-8 rounded-md relative">
        <div className={`absolute inset-0 ${nodeColor} rounded-md`} />
        <div className={`absolute left-2 right-2 top-1/2 h-1 ${edgeColor} rounded-full`} />
      </div>
    </button>
  );
};

export function VisualizationToolbar({
  showGrid,
  setShowGrid,
  showLabels,
  setShowLabels,
  curved,
  setCurved,
  lineWidth,
  setLineWidth,
  currentTheme,
  setCurrentTheme,
}: {
  showGrid: boolean;
  setShowGrid: (show: boolean) => void;
  showLabels: boolean;
  setShowLabels: (show: boolean) => void;
  curved: boolean;
  setCurved: (curved: boolean) => void;
  lineWidth: number;
  setLineWidth: (width: number) => void;
  currentTheme: 'default' | 'orange' | 'purple' | 'green' | 'mint';
  setCurrentTheme: (theme: 'default' | 'orange' | 'purple' | 'green' | 'mint') => void;
}) {
  return (
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-4">
        <ToggleButton
          checked={showGrid}
          label="Grid"
          onChange={setShowGrid}
        />
        <ToggleButton
          checked={showLabels}
          label="Labels"
          onChange={setShowLabels}
        />
        <ToggleButton
          checked={curved}
          label="Curved Links"
          onChange={setCurved}
        />
      </div>

      <div className="w-px h-6 bg-gray-300" />

      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Line Width:</span>
        <input
          type="range"
          min="0.01"
          max="0.2"
          step="0.01"
          value={lineWidth}
          onChange={(e) => setLineWidth(parseFloat(e.target.value))}
          className="w-20"
        />
        <span className="text-xs text-gray-500 w-8">{lineWidth.toFixed(2)}</span>
      </div>

      <div className="w-px h-6 bg-gray-300" />

      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Theme:</span>
        <div className="flex gap-2">
          {(['default', 'orange', 'purple', 'green', 'mint'] as const).map(theme => (
            <ThemeButton
              key={theme}
              theme={theme}
              active={currentTheme === theme}
              onClick={() => setCurrentTheme(theme)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
