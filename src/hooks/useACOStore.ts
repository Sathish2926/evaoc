'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode, useMemo } from 'react';

export interface Node {
  id: number;
  x: number;
  y: number;
  type: 'start' | 'destination' | 'charging' | 'city';
  label?: string;
  visited?: boolean;
}

export interface Edge {
  from: number;
  to: number;
  distance: number;
  pheromone: number;
  initialPheromone: number;
}

export interface Ant {
  id: number;
  currentNode: number;
  path: number[];
  distance: number;
  isComplete: boolean;
  trailPoints: Array<{ x: number; y: number }>;
}

export interface EV {
  currentNode: number;
  path: number[];
  battery: number;
  maxBattery: number;
  distance: number;
  chargingStops: number;
  isMoving: boolean;
  progress: number;
}

export interface ACOState {
  nodes: Node[];
  edges: Edge[];
  ants: Ant[];
  iteration: number;
  bestDistance: number;
  bestPath: number[];
  totalAntsExplored: number;
  ev: EV;
  isRunning: boolean;
  isPaused: boolean;
  phase: 'initialization' | 'exploration' | 'optimization' | 'ev-routing' | 'completed';
  executionTime: number;
  explanationMessages: string[];
}

export interface ACOContextType extends ACOState {
  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: Edge[]) => void;
  setAnts: (ants: Ant[]) => void;
  updateAnt: (antId: number, ant: Ant) => void;
  setIteration: (iteration: number) => void;
  setBestDistance: (distance: number) => void;
  setBestPath: (path: number[]) => void;
  incrementAntsExplored: () => void;
  updatePheromone: (from: number, to: number, value: number) => void;
  setEV: (ev: EV) => void;
  updateEV: (partial: Partial<EV>) => void;
  setIsRunning: (running: boolean) => void;
  setIsPaused: (paused: boolean) => void;
  setPhase: (phase: string) => void;
  setExecutionTime: (time: number) => void;
  addExplanation: (message: string) => void;
  clearExplanations: () => void;
  reset: () => void;
}

const initialState: ACOState = {
  nodes: [],
  edges: [],
  ants: [],
  iteration: 0,
  bestDistance: Infinity,
  bestPath: [],
  totalAntsExplored: 0,
  ev: {
    currentNode: 0,
    path: [],
    battery: 100,
    maxBattery: 100,
    distance: 0,
    chargingStops: 0,
    isMoving: false,
    progress: 0,
  },
  isRunning: false,
  isPaused: false,
  phase: 'initialization',
  executionTime: 0,
  explanationMessages: [],
};

const ACOContext = createContext<ACOContextType | undefined>(undefined);

export function useACOStore() {
  const context = useContext(ACOContext);
  if (context === undefined) {
    throw new Error('useACOStore must be used within an ACOProvider');
  }
  return context;
}

interface ACOProviderProps {
  children: ReactNode;
}

export function ACOProvider({ children }: ACOProviderProps) {
  const [state, setState] = useState<ACOState>(initialState);

  const setNodes = useCallback((nodes: Node[]) => {
    setState((prev) => ({ ...prev, nodes }));
  }, []);

  const setEdges = useCallback((edges: Edge[]) => {
    setState((prev) => ({ ...prev, edges }));
  }, []);

  const setAnts = useCallback((ants: Ant[]) => {
    setState((prev) => ({ ...prev, ants }));
  }, []);

  const updateAnt = useCallback((antId: number, ant: Ant) => {
    setState((prev) => ({
      ...prev,
      ants: prev.ants.map((a) => (a.id === antId ? ant : a)),
    }));
  }, []);

  const setIteration = useCallback((iteration: number) => {
    setState((prev) => ({ ...prev, iteration }));
  }, []);

  const setBestDistance = useCallback((distance: number) => {
    setState((prev) => ({ ...prev, bestDistance: distance }));
  }, []);

  const setBestPath = useCallback((path: number[]) => {
    setState((prev) => ({ ...prev, bestPath: path }));
  }, []);

  const incrementAntsExplored = useCallback(() => {
    setState((prev) => ({ ...prev, totalAntsExplored: prev.totalAntsExplored + 1 }));
  }, []);

  const updatePheromone = useCallback((from: number, to: number, value: number) => {
    setState((prev) => ({
      ...prev,
      edges: prev.edges.map((edge) =>
        (edge.from === from && edge.to === to) || (edge.from === to && edge.to === from)
          ? { ...edge, pheromone: Math.max(0.1, value) }
          : edge
      ),
    }));
  }, []);

  const setEV = useCallback((ev: EV) => {
    setState((prev) => ({ ...prev, ev }));
  }, []);

  const updateEV = useCallback((partial: Partial<EV>) => {
    setState((prev) => ({
      ...prev,
      ev: { ...prev.ev, ...partial },
    }));
  }, []);

  const setIsRunning = useCallback((running: boolean) => {
    setState((prev) => ({ ...prev, isRunning: running }));
  }, []);

  const setIsPaused = useCallback((paused: boolean) => {
    setState((prev) => ({ ...prev, isPaused: paused }));
  }, []);

  const setPhase = useCallback((phase: string) => {
    setState((prev) => ({ ...prev, phase: phase as any }));
  }, []);

  const setExecutionTime = useCallback((time: number) => {
    setState((prev) => ({ ...prev, executionTime: time }));
  }, []);

  const addExplanation = useCallback((message: string) => {
    setState((prev) => ({
      ...prev,
      explanationMessages: [...prev.explanationMessages.slice(-9), message],
    }));
  }, []);

  const clearExplanations = useCallback(() => {
    setState((prev) => ({ ...prev, explanationMessages: [] }));
  }, []);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      setNodes,
      setEdges,
      setAnts,
      updateAnt,
      setIteration,
      setBestDistance,
      setBestPath,
      incrementAntsExplored,
      updatePheromone,
      setEV,
      updateEV,
      setIsRunning,
      setIsPaused,
      setPhase,
      setExecutionTime,
      addExplanation,
      clearExplanations,
      reset,
    }),
    [
      state,
      setNodes,
      setEdges,
      setAnts,
      updateAnt,
      setIteration,
      setBestDistance,
      setBestPath,
      incrementAntsExplored,
      updatePheromone,
      setEV,
      updateEV,
      setIsRunning,
      setIsPaused,
      setPhase,
      setExecutionTime,
      addExplanation,
      clearExplanations,
      reset,
    ]
  );

  return React.createElement(
    ACOContext.Provider,
    { value },
    children
  );
}
