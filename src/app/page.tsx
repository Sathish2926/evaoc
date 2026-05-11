'use client';

import React, { useState, useMemo } from 'react';
import { useACOStore } from '@/hooks/useACOStore';
import { useACOSimulation } from '@/hooks/useACOSimulation';
import { GraphCanvas } from '@/components/GraphCanvas';
import { ControlPanel } from '@/components/ControlPanel';
import { StatsPanel } from '@/components/StatsPanel';
import { ExplanationPanel } from '@/components/ExplanationPanel';
import { EVRenderer } from '@/components/EVRenderer';

export default function Home() {
  const store = useACOStore();
  const { startSimulation, pauseSimulation, resumeSimulation, resetSimulation, setSpeed } =
    useACOSimulation();
  const [speed, setSpeedState] = useState(1);

  // Memoize max pheromone calculation
  const maxPheromone = useMemo(() => {
    if (store.edges.length === 0) return 1;
    const max = Math.max(...store.edges.map((e) => e.pheromone));
    return Math.max(1, max);
  }, [store.edges]);

  const handleStart = () => {
    if (store.isRunning) {
      resumeSimulation();
    } else {
      startSimulation();
    }
  };

  const handleSpeedChange = (newSpeed: number) => {
    setSpeed(newSpeed);
    setSpeedState(newSpeed);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white overflow-hidden">
      {/* Header */}
      <header className="border-b border-cyan-500/20 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-lime-400">
                ⚡ EV CHARGING ROUTE OPTIMIZER
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                Powered by Ant Colony Optimization Algorithm
              </p>
            </div>
            <div className="text-right text-sm text-gray-300">
              <p>🤖 Swarm Intelligence at Work</p>
              <p className="text-cyan-400 font-mono">Phase: {store.phase}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar */}
          <div className="space-y-6">
            <ControlPanel
              isRunning={store.isRunning}
              isPaused={store.isPaused}
              phase={store.phase}
              onStart={handleStart}
              onPause={pauseSimulation}
              onReset={resetSimulation}
              onSpeedChange={handleSpeedChange}
              speed={speed}
            />

            <StatsPanel
              iteration={store.iteration}
              bestDistance={store.bestDistance}
              totalAntsExplored={store.totalAntsExplored}
              executionTime={store.executionTime}
              battery={store.ev.battery}
              chargingStops={store.ev.chargingStops}
              pheromoneStrength={maxPheromone}
            />
          </div>

          {/* Center Canvas */}
          <div className="lg:col-span-2">
            <div className="relative w-full aspect-square lg:aspect-auto lg:h-[600px]">
              <GraphCanvas
                nodes={store.nodes}
                edges={store.edges}
                ants={store.ants}
                bestPath={store.bestPath}
                width={650}
                height={600}
                showBestPath={store.phase === 'completed'}
              />
              {store.phase !== 'initialization' && store.ev.path.length > 0 && (
                <EVRenderer ev={store.ev} nodes={store.nodes} width={650} height={600} />
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            <ExplanationPanel messages={store.explanationMessages} phase={store.phase} />
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-800/50 border border-cyan-500/20 rounded">
            <h3 className="text-sm font-bold text-cyan-400 mb-2">🐜 How It Works</h3>
            <ul className="text-xs text-gray-300 space-y-1">
              <li>• Ants explore routes from start to destination</li>
              <li>• Successful paths attract more ants</li>
              <li>• Weak paths evaporate naturally</li>
              <li>• Optimal route emerges from collective behavior</li>
            </ul>
          </div>

          <div className="p-4 bg-slate-800/50 border border-cyan-500/20 rounded">
            <h3 className="text-sm font-bold text-cyan-400 mb-2">🔋 EV Constraints</h3>
            <ul className="text-xs text-gray-300 space-y-1">
              <li>• Battery range: 300km</li>
              <li>• Consumption: 0.33% per km</li>
              <li>• Charging rate: 2% per second</li>
              <li>• Low battery alert: 20%</li>
            </ul>
          </div>

          <div className="p-4 bg-slate-800/50 border border-cyan-500/20 rounded">
            <h3 className="text-sm font-bold text-cyan-400 mb-2">📊 ACO Parameters</h3>
            <ul className="text-xs text-gray-300 space-y-1">
              <li>• Ants: 20 per iteration</li>
              <li>• Iterations: 50 max</li>
              <li>• Pheromone decay: 50%</li>
              <li>• Alpha (weight): 1.0</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl animate-pulse animation-delay-2000" />
      </div>
    </main>
  );
}
