'use client';

import React from 'react';
import { formatDistance, formatTime, formatBattery } from '@/utils/helpers';

interface StatsPanelProps {
  iteration: number;
  bestDistance: number;
  totalAntsExplored: number;
  executionTime: number;
  battery: number;
  chargingStops: number;
  pheromoneStrength: number;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({
  iteration,
  bestDistance,
  totalAntsExplored,
  executionTime,
  battery,
  chargingStops,
  pheromoneStrength,
}) => {
  const stats = [
    { label: 'Iteration', value: iteration, icon: '⚙️' },
    { label: 'Ants Explored', value: totalAntsExplored, icon: '🐜' },
    { label: 'Best Distance', value: formatDistance(bestDistance), icon: '📏' },
    { label: 'Execution Time', value: formatTime(executionTime), icon: '⏱️' },
    { label: 'Battery Level', value: formatBattery(battery), icon: '🔋' },
    { label: 'Charging Stops', value: chargingStops, icon: '⚡' },
    { label: 'Pheromone Strength', value: pheromoneStrength.toFixed(2), icon: '✨' },
  ];

  return (
    <div className="bg-slate-900/80 border border-cyan-500/30 rounded-lg p-6 backdrop-blur-sm">
      <h2 className="text-lg font-bold text-cyan-400 mb-4">📊 LIVE STATISTICS</h2>

      <div className="grid grid-cols-1 gap-2">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-3 bg-slate-800/50 rounded border border-cyan-500/20 hover:border-cyan-500/50 transition-all"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">{stat.icon}</span>
              <span className="text-sm text-gray-300">{stat.label}</span>
            </div>
            <span className="text-sm font-mono text-lime-400 font-semibold">
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-4 space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-400">Algorithm Progress</span>
          <span className="text-xs font-mono text-cyan-400">
            {Math.min(100, Math.floor((iteration / 50) * 100))}%
          </span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden border border-cyan-500/20">
          <div
            className="h-full bg-gradient-to-r from-lime-500 to-cyan-400 transition-all duration-300"
            style={{
              width: `${Math.min(100, (iteration / 50) * 100)}%`,
              boxShadow: '0 0 10px rgba(0, 255, 100, 0.5)',
            }}
          />
        </div>
      </div>

      {/* Battery Progress Bar */}
      <div className="mt-4 space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-400">Battery Status</span>
          <span className="text-xs font-mono text-yellow-400">{formatBattery(battery)}</span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden border border-yellow-500/20">
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${battery}%`,
              backgroundColor: battery > 30 ? '#FFD700' : '#FF6B6B',
              boxShadow:
                battery > 30 ? '0 0 10px rgba(255, 215, 0, 0.5)' : '0 0 10px rgba(255, 107, 107, 0.5)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
