import { Node, Edge, Ant } from '@/hooks/useACOStore';

export interface ACOParams {
  numAnts: number;
  numIterations: number;
  alpha: number; // pheromone importance
  beta: number; // distance importance
  evaporationRate: number;
  pheromoneDeposit: number;
}

const defaultParams: ACOParams = {
  numAnts: 20,
  numIterations: 50,
  alpha: 1.0,
  beta: 2.0,
  evaporationRate: 0.5,
  pheromoneDeposit: 100,
};

export class AntColonyOptimization {
  private params: ACOParams;
  private nodes: Node[];
  private edges: Edge[];
  private distanceMatrix: number[][] = [];
  private pheromoneMatrix: number[][] = [];

  constructor(nodes: Node[], edges: Edge[], params: Partial<ACOParams> = {}) {
    this.nodes = nodes;
    this.edges = edges;
    this.params = { ...defaultParams, ...params };
    this.initializeMatrices();
  }

  private initializeMatrices() {
    const n = this.nodes.length;
    this.distanceMatrix = Array(n)
      .fill(0)
      .map(() => Array(n).fill(Infinity));
    this.pheromoneMatrix = Array(n)
      .fill(0)
      .map(() => Array(n).fill(1.0));

    // Fill distance matrix
    for (let i = 0; i < n; i++) {
      this.distanceMatrix[i][i] = 0;
    }

    this.edges.forEach((edge) => {
      this.distanceMatrix[edge.from][edge.to] = edge.distance;
      this.distanceMatrix[edge.to][edge.from] = edge.distance;
    });
  }

  updatePheromone(edges: Edge[]) {
    edges.forEach((edge) => {
      this.pheromoneMatrix[edge.from][edge.to] = edge.pheromone;
      this.pheromoneMatrix[edge.to][edge.from] = edge.pheromone;
    });
  }

  getPheromoneMatrix(): number[][] {
    return this.pheromoneMatrix.map(row => [...row]);
  }

  evaporatePheromone() {
    for (let i = 0; i < this.pheromoneMatrix.length; i++) {
      for (let j = 0; j < this.pheromoneMatrix[i].length; j++) {
        this.pheromoneMatrix[i][j] *= (1 - this.params.evaporationRate);
        this.pheromoneMatrix[i][j] = Math.max(0.1, this.pheromoneMatrix[i][j]);
      }
    }
  }

  depositPheromone(path: number[], distance: number) {
    const deposit = this.params.pheromoneDeposit / distance;
    for (let i = 0; i < path.length - 1; i++) {
      const from = path[i];
      const to = path[i + 1];
      this.pheromoneMatrix[from][to] += deposit;
      this.pheromoneMatrix[to][from] += deposit;
    }
  }

  getNextNode(currentNode: number, unvisited: number[]): number {
    if (unvisited.length === 0) return -1;

    const probabilities: number[] = [];
    let totalProbability = 0;

    for (const nextNode of unvisited) {
      const pheromone = Math.pow(
        this.pheromoneMatrix[currentNode][nextNode],
        this.params.alpha
      );
      const visibility = Math.pow(
        1 / (this.distanceMatrix[currentNode][nextNode] + 0.0001),
        this.params.beta
      );
      const probability = pheromone * visibility;
      probabilities.push(probability);
      totalProbability += probability;
    }

    // Roulette wheel selection
    let randomValue = Math.random() * totalProbability;
    for (let i = 0; i < unvisited.length; i++) {
      randomValue -= probabilities[i];
      if (randomValue <= 0) {
        return unvisited[i];
      }
    }

    return unvisited[unvisited.length - 1];
  }

  buildAntPath(startNode: number, endNode: number): number[] {
    const path = [startNode];
    const unvisited = this.nodes
      .map((_, i) => i)
      .filter((i) => i !== startNode);

    while (path[path.length - 1] !== endNode && unvisited.length > 0) {
      const nextNode = this.getNextNode(path[path.length - 1], unvisited);
      if (nextNode === -1) break;
      path.push(nextNode);
      unvisited.splice(unvisited.indexOf(nextNode), 1);
    }

    if (path[path.length - 1] !== endNode) {
      path.push(endNode);
    }

    return path;
  }

  calculateDistance(path: number[]): number {
    let distance = 0;
    for (let i = 0; i < path.length - 1; i++) {
      distance += this.distanceMatrix[path[i]][path[i + 1]];
    }
    return distance;
  }

  generateAnts(
    startNode: number,
    endNode: number
  ): Array<{ path: number[]; distance: number }> {
    const ants: Array<{ path: number[]; distance: number }> = [];
    for (let i = 0; i < this.params.numAnts; i++) {
      const path = this.buildAntPath(startNode, endNode);
      const distance = this.calculateDistance(path);
      ants.push({ path, distance });
    }
    return ants;
  }
}

export function createRandomGraph(
  numNodes: number = 8,
  numChargingStations: number = 2
): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  // Generate random nodes
  const padding = 50;
  const width = 600;
  const height = 400;

  // Start node
  nodes.push({
    id: 0,
    x: padding + Math.random() * (width - 2 * padding),
    y: padding + Math.random() * (height - 2 * padding),
    type: 'start',
    label: 'START',
  });

  // Destination node
  nodes.push({
    id: 1,
    x: padding + Math.random() * (width - 2 * padding),
    y: padding + Math.random() * (height - 2 * padding),
    type: 'destination',
    label: 'DEST',
  });

  // Charging stations
  for (let i = 0; i < numChargingStations; i++) {
    nodes.push({
      id: 2 + i,
      x: padding + Math.random() * (width - 2 * padding),
      y: padding + Math.random() * (height - 2 * padding),
      type: 'charging',
      label: `CS${i + 1}`,
    });
  }

  // Regular city nodes
  for (let i = 2 + numChargingStations; i < numNodes; i++) {
    nodes.push({
      id: i,
      x: padding + Math.random() * (width - 2 * padding),
      y: padding + Math.random() * (height - 2 * padding),
      type: 'city',
      label: `C${i}`,
    });
  }

  // Generate random edges
  for (let i = 0; i < numNodes; i++) {
    for (let j = i + 1; j < numNodes; j++) {
      if (Math.random() > 0.3) {
        // 70% chance to create edge
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        edges.push({
          from: i,
          to: j,
          distance,
          pheromone: 1.0,
          initialPheromone: 1.0,
        });
      }
    }
  }

  // Ensure connectivity
  for (let i = 0; i < numNodes - 1; i++) {
    const hasConnection = edges.some(
      (e) =>
        (e.from === i && e.to === i + 1) ||
        (e.from === i + 1 && e.to === i)
    );

    if (!hasConnection) {
      const dx = nodes[i].x - nodes[i + 1].x;
      const dy = nodes[i].y - nodes[i + 1].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      edges.push({
        from: i,
        to: i + 1,
        distance,
        pheromone: 1.0,
        initialPheromone: 1.0,
      });
    }
  }

  return { nodes, edges };
}
