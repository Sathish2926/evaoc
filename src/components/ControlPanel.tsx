'use client';

import React from 'react';

interface ControlPanelProps {
  isRunning: boolean;
  isPaused: boolean;
  phase: string;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
  speed: number;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  isRunning,
  isPaused,
  phase,
  onStart,
  onPause,
  onReset,
  onSpeedChange,
  speed,
}) => {
  return (
    <div className="bg-slate-900/80 border border-cyan-500/30 rounded-lg p-6 backdrop-blur-sm">
      <h2 className="text-lg font-bold text-cyan-400 mb-4">🎮 SIMULATION CONTROL</h2>

      <div className="space-y-4">
        {/* Status */}
        <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded border border-cyan-500/20">
          <span className="text-sm text-gray-300">Status:</span>
          <span className="text-sm font-mono text-lime-400">
            {isRunning ? (isPaused ? 'PAUSED' : 'RUNNING') : 'IDLE'}
          </span>
        </div>

        {/* Phase */}
        <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded border border-cyan-500/20">
          <span className="text-sm text-gray-300">Phase:</span>
          <span className="text-sm font-mono text-yellow-400 capitalize">{phase}</span>
        </div>

        {/* Control Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onStart}
            disabled={isRunning && !isPaused}
            className="px-4 py-2 bg-lime-600 hover:bg-lime-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded font-semibold text-sm transition-all"
          >
            {isRunning ? 'RESUME' : 'START'}
          </button>

          <button
            onClick={onPause}
            disabled={!isRunning || isPaused}
            className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded font-semibold text-sm transition-all"
          >
            PAUSE
          </button>
        </div>

        <button
          onClick={onReset}
          className="w-full px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded font-semibold text-sm transition-all border border-slate-500"
        >
          RESET
        </button>

        {/* Speed Control */}
        <div className="space-y-2">
          <label className="text-sm text-gray-300 block">Simulation Speed</label>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.5"
            value={speed}
            onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
            className="w-full"
            style={{
              accentColor: '#00ff41',
            }}
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>0.5x</span>
            <span className="text-cyan-400 font-mono">{speed.toFixed(1)}x</span>
            <span>3x</span>
          </div>
        </div>
      </div>
    </div>
  );
};
