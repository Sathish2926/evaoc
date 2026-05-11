'use client';

import React, { useEffect, useRef } from 'react';

interface ExplanationPanelProps {
  messages: string[];
  phase: string;
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({ messages, phase }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const phaseDescriptions: Record<string, string> = {
    initialization: 'Generating random graph with cities, charging stations, and roads...',
    exploration: 'Ants are exploring different routes. Each ant leaves a pheromone trail. Paths with more ants become stronger.',
    optimization:
      'Weak pheromone trails are evaporating. Ants are attracted to paths with more pheromone. The optimal route is emerging!',
    'ev-routing': 'EV analyzing the optimal route found by ants. Considering battery constraints and charging stops.',
    completed: 'Optimization complete! EV has the optimal charging-aware route.',
  };

  return (
    <div className="bg-slate-900/80 border border-cyan-500/30 rounded-lg p-6 backdrop-blur-sm flex flex-col h-full">
      <h2 className="text-lg font-bold text-cyan-400 mb-4">🤖 ACO EXPLANATION</h2>

      {/* Phase Description */}
      <div className="mb-4 p-3 bg-cyan-900/20 border border-cyan-500/30 rounded text-sm text-cyan-200">
        <p className="font-mono text-xs">
          {phaseDescriptions[phase as keyof typeof phaseDescriptions] || 'Processing...'}
        </p>
      </div>

      {/* Messages Log */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-2 mb-4 pr-2"
        style={{
          scrollBehavior: 'smooth',
        }}
      >
        {messages.length === 0 ? (
          <div className="text-gray-500 text-sm italic">Waiting for simulation to start...</div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className="p-2 bg-slate-800/50 rounded border-l-2 border-lime-500/50 text-sm text-gray-200 animate-fade-in"
            >
              <span className="font-mono text-xs text-lime-400">[{idx + 1}]</span> {msg}
            </div>
          ))
        )}
      </div>

      {/* Algorithm Info */}
      <div className="border-t border-cyan-500/20 pt-3">
        <details className="text-xs text-gray-400 cursor-pointer">
          <summary className="hover:text-cyan-400 transition-colors font-semibold">
            ℹ️ How does ACO work?
          </summary>
          <div className="mt-2 space-y-2 text-gray-300 bg-slate-800/50 p-2 rounded">
            <p>
              <strong>1. Exploration:</strong> Multiple ants explore different routes from start to destination.
            </p>
            <p>
              <strong>2. Pheromone:</strong> Ants deposit pheromone on paths they travel. Shorter paths get more pheromone.
            </p>
            <p>
              <strong>3. Attraction:</strong> Future ants are attracted to stronger pheromone trails.
            </p>
            <p>
              <strong>4. Evaporation:</strong> Weak pheromones fade over time, eliminating bad routes.
            </p>
            <p>
              <strong>5. Convergence:</strong> The colony collectively discovers the optimal route!
            </p>
          </div>
        </details>
      </div>
    </div>
  );
};
