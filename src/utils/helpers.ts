import { Node } from '@/hooks/useACOStore';

export const BATTERY_CONFIG = {
  MAX_RANGE: 300, // km
  CONSUMPTION_RATE: 0.33, // % per km
  CHARGING_RATE: 2, // % per second
  LOW_BATTERY_THRESHOLD: 20,
};

export function calculateBatteryConsumption(distance: number): number {
  return (distance / BATTERY_CONFIG.MAX_RANGE) * 100;
}

export function findNearestChargingStation(
  currentNodeId: number,
  chargingStations: Node[],
  nodes: Node[]
): Node | null {
  if (chargingStations.length === 0) return null;

  let nearest = chargingStations[0];
  let minDistance = Infinity;

  const currentNode = nodes.find((n) => n.id === currentNodeId);
  if (!currentNode) return chargingStations[0];

  chargingStations.forEach((station) => {
    const dx = currentNode.x - station.x;
    const dy = currentNode.y - station.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < minDistance) {
      minDistance = distance;
      nearest = station;
    }
  });

  return nearest;
}

export function findPath(
  startNodeId: number,
  endNodeId: number,
  nodes: Node[]
): number[] {
  // Simple path finding - can be enhanced with Dijkstra
  const path: number[] = [startNodeId];
  const visited = new Set([startNodeId]);
  let current = startNodeId;

  while (current !== endNodeId && visited.size < nodes.length) {
    // Find nearest unvisited node
    let nearest = -1;
    let minDistance = Infinity;
    const currentNode = nodes.find((n) => n.id === current);

    nodes.forEach((node) => {
      if (!visited.has(node.id)) {
        const dx = currentNode!.x - node.x;
        const dy = currentNode!.y - node.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < minDistance) {
          minDistance = distance;
          nearest = node.id;
        }
      }
    });

    if (nearest === -1) break;

    path.push(nearest);
    visited.add(nearest);
    current = nearest;
  }

  if (path[path.length - 1] !== endNodeId) {
    path.push(endNodeId);
  }

  return path;
}

export function calculatePathDistance(path: number[], nodes: Node[]): number {
  let distance = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const from = nodes.find((n) => n.id === path[i]);
    const to = nodes.find((n) => n.id === path[i + 1]);

    if (from && to) {
      const dx = from.x - to.x;
      const dy = from.y - to.y;
      distance += Math.sqrt(dx * dx + dy * dy);
    }
  }
  return distance;
}

export function generateExplanationMessage(
  phase: string,
  iteration?: number,
  bestDistance?: number
): string {
  const messages: Record<string, string[]> = {
    exploration: [
      "🐜 Ants are exploring multiple routes simultaneously...",
      "🐜 Each ant follows pheromone trails and heuristics.",
      "🐜 Ants leaving pheromone on their paths...",
      "🐜 Different routes show different pheromone intensities.",
    ],
    optimization: [
      "✨ Pheromone evaporation is reducing weak paths.",
      "✨ Shorter paths accumulate pheromones faster.",
      "✨ More ants are attracted to stronger paths.",
      "✨ Optimal route is gradually emerging...",
      "✨ Route convergence detected!",
    ],
    "ev-routing": [
      "🔋 EV is calculating battery-aware route...",
      "🔋 Identifying charging station requirements...",
      "🔋 Optimizing stops for efficiency...",
      "🔋 EV is ready to navigate!",
    ],
    completed: [
      "🎯 Optimization complete!",
      "🎯 Best route discovered by swarm intelligence.",
      "🎯 EV can now navigate efficiently.",
    ],
  };

  const phaseMessages = messages[phase] || ["Processing..."];
  return phaseMessages[Math.floor(Math.random() * phaseMessages.length)];
}

export function formatDistance(distance: number): string {
  return distance.toFixed(1);
}

export function formatBattery(battery: number): string {
  return Math.round(battery) + "%";
}

export function formatTime(seconds: number): string {
  if (seconds < 60) {
    return seconds.toFixed(1) + "s";
  }
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = (seconds % 60).toFixed(1);
  return `${minutes}m ${remainingSeconds}s`;
}
