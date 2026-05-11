'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useACOStore, Ant } from '@/hooks/useACOStore';
import { AntColonyOptimization, createRandomGraph } from '@/algorithms/aco';
import { generateExplanationMessage } from '@/utils/helpers';

export const useACOSimulation = () => {
  const store = useACOStore();
  const acoRef = useRef<AntColonyOptimization | null>(null);
  const animationRef = useRef<number | null>(null);
  const isRunningRef = useRef(false);
  const speedRef = useRef(1);
  const isInitializedRef = useRef(false);

  const initializeGraph = useCallback(() => {
    if (isInitializedRef.current) return;
    isInitializedRef.current = true;

    const { nodes, edges } = createRandomGraph(8, 2);
    
    // Batch initialization into one update cycle
    store.setNodes(nodes);
    store.setEdges(edges);
    store.reset();
    
    acoRef.current = new AntColonyOptimization(nodes, edges, {
      numAnts: 20,
      numIterations: 50,
      alpha: 1.0,
      beta: 2.0,
      evaporationRate: 0.5,
      pheromoneDeposit: 100,
    });
    store.addExplanation('🔧 Graph initialized with random nodes and edges.');
  }, [store]);

  const runACOIteration = useCallback(() => {
    if (!acoRef.current) return;

    const nodes = store.nodes;
    const edges = store.edges;
    const iteration = store.iteration;

    if (!nodes.length || !edges.length) return;

    acoRef.current.updatePheromone(edges);
    acoRef.current.evaporatePheromone();

    const antResults = acoRef.current.generateAnts(0, 1);
    const ants: Ant[] = antResults.map((result, idx) => ({
      id: idx,
      currentNode: result.path[result.path.length - 1],
      path: result.path,
      distance: result.distance,
      isComplete: true,
      trailPoints: [],
    }));

    store.setAnts(ants);
    store.incrementAntsExplored();

    antResults.forEach((result) => {
      acoRef.current!.depositPheromone(result.path, result.distance);
    });

    let bestDist = store.bestDistance;
    let bestPath = store.bestPath;

    antResults.forEach((result) => {
      if (result.distance < bestDist) {
        bestDist = result.distance;
        bestPath = result.path;
      }
    });

    store.setBestDistance(bestDist);
    store.setBestPath(bestPath);

    const updatedEdges = edges.map((edge) => {
      const pheromoneMatrix = acoRef.current!.getPheromoneMatrix();
      return {
        ...edge,
        pheromone: pheromoneMatrix[edge.from][edge.to],
      };
    });

    store.setEdges(updatedEdges);
    store.setIteration(iteration + 1);

    if (iteration % 5 === 0) {
      store.addExplanation(generateExplanationMessage('exploration'));
    }
  }, [store]);

  const startSimulation = useCallback(() => {
    // Initialize on first start
    if (!isInitializedRef.current) {
      initializeGraph();
    }

    store.setIsRunning(true);
    store.setIsPaused(false);
    store.setPhase('exploration');
    isRunningRef.current = true;

    const startTime = Date.now();
    let lastIterationUpdate = Date.now();

    const animate = () => {
      if (!isRunningRef.current) return;

      const currentTime = Date.now();
      const elapsed = (currentTime - startTime) / 1000;
      const iterationTimeMs = 50 / speedRef.current;

      if (currentTime - lastIterationUpdate >= iterationTimeMs && store.iteration < 50) {
        runACOIteration();
        lastIterationUpdate = currentTime;
        store.setExecutionTime(elapsed);
      } else if (store.iteration >= 50) {
        store.setPhase('completed');
        store.setIsRunning(false);
        store.addExplanation('✅ Optimization complete! Best route found.');
        isRunningRef.current = false;
        return;
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
  }, [store, runACOIteration, initializeGraph]);

  const pauseSimulation = useCallback(() => {
    store.setIsPaused(true);
    isRunningRef.current = false;
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  }, [store]);

  const resumeSimulation = useCallback(() => {
    store.setIsPaused(false);
    isRunningRef.current = true;
    
    const startTime = Date.now();
    let lastIterationUpdate = Date.now();

    const animate = () => {
      if (!isRunningRef.current) return;

      const currentTime = Date.now();
      const elapsed = (currentTime - startTime) / 1000;
      const iterationTimeMs = 50 / speedRef.current;

      if (currentTime - lastIterationUpdate >= iterationTimeMs && store.iteration < 50) {
        runACOIteration();
        lastIterationUpdate = currentTime;
        store.setExecutionTime(elapsed);
      } else if (store.iteration >= 50) {
        store.setPhase('completed');
        store.setIsRunning(false);
        isRunningRef.current = false;
        return;
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
  }, [store, runACOIteration]);

  const resetSimulation = useCallback(() => {
    isRunningRef.current = false;
    isInitializedRef.current = false;
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    store.reset();
    store.clearExplanations();
    initializeGraph();
  }, [store, initializeGraph]);

  const setSpeed = useCallback((speed: number) => {
    speedRef.current = speed;
  }, []);

  useEffect(() => {
    return () => {
      isRunningRef.current = false;
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return {
    startSimulation,
    pauseSimulation,
    resumeSimulation,
    resetSimulation,
    setSpeed,
    initializeGraph,
  };
};
