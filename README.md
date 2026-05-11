# ⚡ EV Charging Route Optimization using Ant Colony Optimization

A premium interactive web application that visually explains the Ant Colony Optimization (ACO) algorithm in a real-world Electric Vehicle (EV) routing scenario.

## 🎯 Overview

This application demonstrates how a colony of artificial ants can collectively discover optimal routes for electric vehicles, considering battery constraints and charging station locations. Even beginners unfamiliar with ACO will understand the algorithm simply by watching the simulation.

## ✨ Features

### 🐜 Ant Colony Optimization Visualization
- **Live Ant Simulation**: Watch 20 ants explore different routes simultaneously
- **Pheromone Trails**: See paths strengthen and weaken based on success
- **Pheromone Evaporation**: Weak routes naturally fade away over time
- **Convergence**: Witness the colony collectively discover the optimal path

### 🚗 EV Vehicle Simulation
- **Battery-Aware Routing**: Routes consider EV battery capacity (300km range)
- **Charging Stops**: Automatic identification of necessary charging stations
- **Battery Drain Animation**: Visual representation of battery consumption
- **Charging Pulse**: Animation shows vehicle charging at stations

### 🎨 Futuristic UI
- **Cyberpunk Neon Theme**: Dark theme with glowing cyan and lime accents
- **Responsive Layout**: Three-column dashboard with interactive panels
- **Real-time Statistics**: Live metrics on algorithm progress and EV state
- **Canvas Animations**: Smooth renderings of graph, ants, and vehicle

### 📊 Educational Panels
- **Live Explanation Panel**: Real-time messages explaining ACO behavior
- **Statistics Panel**: Iteration count, best distance, battery level, etc.
- **Control Panel**: Start, pause, reset, and speed control
- **Info Cards**: How ACO works, EV constraints, and algorithm parameters

## 🛠️ Tech Stack

- **Next.js 16** - React-based SSR framework
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **HTML5 Canvas** - High-performance graphics
- **Context API** - State management (no external dependencies needed)

## 🚀 Installation & Running

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` in your browser.

## 📚 How It Works

### Phase 1: Graph Initialization
Random cities, charging stations, and road connections are generated.

### Phase 2: Ant Exploration
- 20 ants explore different routes from start to destination
- Each ant uses pheromone trails and distance heuristics to choose paths
- Probability = Pheromone^α × Visibility^β

### Phase 3: Pheromone Update
- Ants deposit pheromone proportional to path quality (inverse of distance)
- Shorter paths receive more pheromone
- Pheromone evaporates over time (50% decay rate)

### Phase 4: Convergence
- After 50 iterations, the optimal route emerges
- More ants follow the best path
- Weak paths disappear completely

### Phase 5: EV Routing
- EV analyzes the optimal route
- Identifies charging stops if distance exceeds battery range
- Displays final optimized path

## 🎮 User Controls

- **START** - Begin simulation
- **PAUSE** - Pause current simulation
- **RESUME** - Continue from pause
- **RESET** - Clear and restart
- **Speed Slider** - Adjust simulation speed (0.5x to 3x)

## 📊 Algorithm Parameters

```
Number of Ants: 20 per iteration
Total Iterations: 50
Alpha (Pheromone Weight): 1.0
Beta (Distance Weight): 2.0
Pheromone Evaporation Rate: 50%
Pheromone Deposit Amount: 100
```

## 🔋 EV Battery Configuration

```
Maximum Range: 300 km
Consumption Rate: 0.33% per km
Charging Rate: 2% per second
Low Battery Alert: 20%
```

## 🎨 Node Types & Visualization

- **START Node** (Green) - Starting location
- **DESTINATION Node** (Pink) - Target location
- **CHARGING STATIONS** (Gold) - Pulsing yellow nodes
- **CITY NODES** (Cyan) - Regular waypoints

### Edge Visualization
- **Brightness**: Represents pheromone strength
- **Thickness**: More pheromone = thicker line
- **Glow**: Strong pheromone trails have neon glow effect

## 🔬 Educational Value

This application teaches:
1. **Swarm Intelligence**: How collective behavior emerges from simple rules
2. **Metaheuristics**: Nature-inspired optimization algorithms
3. **Real-world Applications**: EV routing with practical constraints
4. **Algorithm Visualization**: See abstract concepts in action

Perfect for:
- Computer Science Students
- Algorithm Learning
- AI/ML Enthusiasts
- Educational Demonstrations
- Algorithm Competitions

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx           # Main page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles & animations
├── components/
│   ├── GraphCanvas.tsx    # Canvas rendering
│   ├── ControlPanel.tsx   # Simulation controls
│   ├── StatsPanel.tsx     # Statistics display
│   ├── ExplanationPanel.tsx # ACO explanation
│   └── EVRenderer.tsx     # EV animation
├── hooks/
│   ├── useACOStore.ts     # State management (Context API)
│   └── useACOSimulation.ts # Simulation engine
├── algorithms/
│   └── aco.ts             # ACO implementation
├── utils/
│   └── helpers.ts         # Utility functions
└── styles/
    └── animations.css     # Animation definitions
```

## 🎯 Algorithm Details

### Ant Behavior
```typescript
nextNode = select(unvisited) based on:
  - Current pheromone on edge (attraction to successful paths)
  - Distance to node (visibility heuristic)
  - Randomness (exploration vs exploitation)
```

### Pheromone Update
```typescript
evaporation: pheromone *= (1 - evaporationRate)
deposition: pheromone += (depositAmount / pathDistance)
```

### Best Path Selection
The path with the shortest distance from all ant explorations becomes the recommended route.

## 💡 Key Insights

1. **Emergent Optimization**: No central planning, only local interactions
2. **Positive Feedback**: Good solutions attract more ants
3. **Exploration vs Exploitation**: Randomness allows discovering new paths
4. **Temporal Dynamics**: Evaporation prevents stagnation
5. **Practical Application**: EV routing shows real-world relevance

## 🌟 Browser Requirements

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Canvas support required
- ES6+ JavaScript support

## 🔧 Development

```bash
# Run dev server with Turbopack
npm run dev

# Type check
npm run check

# Lint code
npm run lint

# Format code
npm run format
```

## 📝 License

MIT License - Feel free to use for educational purposes

## 🤝 Contributing

Suggestions and improvements are welcome! Fork the repository and create a pull request.

## 🎓 Learning Resources

- Read about [Ant Colony Optimization](https://en.wikipedia.org/wiki/Ant_colony_optimization_algorithms)
- Explore ACO applications in routing and scheduling
- Check out other metaheuristic algorithms (Genetic Algorithms, Particle Swarm, etc.)

## ⚡ Performance Notes

- Optimized for 50 iterations of 20 ants
- Canvas rendering updates at 60 FPS
- Smooth animations even on mid-range hardware
- Context API for minimal bundle overhead

---

**Made with ❤️ for algorithm enthusiasts and learners**
