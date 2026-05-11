'use client';

import React, { useEffect, useRef } from 'react';
import { Node, Edge, Ant } from '@/hooks/useACOStore';

interface GraphCanvasProps {
  nodes: Node[];
  edges: Edge[];
  ants: Ant[];
  bestPath: number[];
  width: number;
  height: number;
  showBestPath?: boolean;
}

export const GraphCanvas: React.FC<GraphCanvasProps> = ({
  nodes,
  edges,
  ants,
  bestPath,
  width,
  height,
  showBestPath = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#0a0e27';
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    drawGrid(ctx, width, height);

    // Draw edges with pheromone
    edges.forEach((edge) => {
      const fromNode = nodes.find((n) => n.id === edge.from);
      const toNode = nodes.find((n) => n.id === edge.to);
      if (!fromNode || !toNode) return;

      const opacity = Math.min(1, edge.pheromone / 10);
      const brightness = Math.floor(100 + opacity * 155);

      ctx.strokeStyle = `rgba(0, ${brightness}, ${brightness}, ${opacity * 0.6})`;
      ctx.lineWidth = 1 + opacity * 3;
      ctx.lineCap = 'round';

      ctx.beginPath();
      ctx.moveTo(fromNode.x, fromNode.y);
      ctx.lineTo(toNode.x, toNode.y);
      ctx.stroke();

      // Draw glow effect for high pheromone
      if (edge.pheromone > 2) {
        ctx.strokeStyle = `rgba(0, ${brightness}, 255, ${(opacity * 0.3) / 2})`;
        ctx.lineWidth = 1 + opacity * 8;
        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.lineTo(toNode.x, toNode.y);
        ctx.stroke();
      }
    });

    // Draw best path if available
    if (showBestPath && bestPath.length > 1) {
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.8)';
      ctx.lineWidth = 3;
      ctx.setLineDash([5, 5]);

      for (let i = 0; i < bestPath.length - 1; i++) {
        const fromNode = nodes.find((n) => n.id === bestPath[i]);
        const toNode = nodes.find((n) => n.id === bestPath[i + 1]);
        if (!fromNode || !toNode) continue;

        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.lineTo(toNode.x, toNode.y);
        ctx.stroke();
      }

      ctx.setLineDash([]);
    }

    // Draw ants
    ants.forEach((ant) => {
      if (ant.trailPoints && ant.trailPoints.length > 0) {
        const lastPoint = ant.trailPoints[ant.trailPoints.length - 1];

        ctx.fillStyle = 'rgba(0, 255, 150, 0.8)';
        ctx.beginPath();
        ctx.arc(lastPoint.x, lastPoint.y, 4, 0, Math.PI * 2);
        ctx.fill();

        // Ant trail
        ctx.strokeStyle = 'rgba(0, 255, 150, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(ant.trailPoints[0].x, ant.trailPoints[0].y);
        for (let i = 1; i < ant.trailPoints.length; i++) {
          ctx.lineTo(ant.trailPoints[i].x, ant.trailPoints[i].y);
        }
        ctx.stroke();
      }
    });

    // Draw nodes
    nodes.forEach((node) => {
      const colors: Record<string, { fill: string; glow: string }> = {
        start: { fill: '#00FF41', glow: 'rgba(0, 255, 65, 0.5)' },
        destination: { fill: '#FF006E', glow: 'rgba(255, 0, 110, 0.5)' },
        charging: { fill: '#FFD700', glow: 'rgba(255, 215, 0, 0.5)' },
        city: { fill: '#00D9FF', glow: 'rgba(0, 217, 255, 0.5)' },
      };

      const colors_choice = colors[node.type] || colors.city;

      // Glow effect
      ctx.fillStyle = colors_choice.glow;
      ctx.beginPath();
      ctx.arc(node.x, node.y, 18, 0, Math.PI * 2);
      ctx.fill();

      // Node circle
      ctx.fillStyle = colors_choice.fill;
      ctx.beginPath();
      ctx.arc(node.x, node.y, 12, 0, Math.PI * 2);
      ctx.fill();

      // Inner circle
      ctx.fillStyle = '#0a0e27';
      ctx.beginPath();
      ctx.arc(node.x, node.y, 9, 0, Math.PI * 2);
      ctx.fill();

      // Node label
      ctx.fillStyle = colors_choice.fill;
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.label || `${node.id}`, node.x, node.y);
    });
  }, [nodes, edges, ants, bestPath, width, height, showBestPath]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="border border-cyan-500/30 rounded-lg bg-gradient-to-b from-slate-900 to-slate-950"
      style={{
        boxShadow: '0 0 20px rgba(0, 255, 255, 0.1), inset 0 0 20px rgba(0, 0, 0, 0.5)',
      }}
    />
  );
};

function drawGrid(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
  ctx.lineWidth = 1;

  const gridSize = 50;
  for (let x = 0; x < width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  for (let y = 0; y < height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
}
