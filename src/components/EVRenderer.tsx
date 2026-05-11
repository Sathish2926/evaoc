'use client';

import React, { useEffect, useRef } from 'react';
import { EV, Node } from '@/hooks/useACOStore';

interface EVRendererProps {
  ev: EV;
  nodes: Node[];
  width: number;
  height: number;
}

export const EVRenderer: React.FC<EVRendererProps> = ({ ev, nodes, width, height }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#0a0e27';
    ctx.fillRect(0, 0, width, height);

    // Draw route path
    if (ev.path.length > 1) {
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.4)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);

      for (let i = 0; i < ev.path.length - 1; i++) {
        const fromNode = nodes.find((n) => n.id === ev.path[i]);
        const toNode = nodes.find((n) => n.id === ev.path[i + 1]);

        if (fromNode && toNode) {
          ctx.beginPath();
          ctx.moveTo(fromNode.x, fromNode.y);
          ctx.lineTo(toNode.x, toNode.y);
          ctx.stroke();
        }
      }

      ctx.setLineDash([]);
    }

    // Draw current position and EV
    const currentNode = nodes.find((n) => n.id === ev.currentNode);
    if (currentNode) {
      // EV glow
      ctx.fillStyle = 'rgba(0, 255, 200, 0.2)';
      ctx.beginPath();
      ctx.arc(currentNode.x, currentNode.y, 35, 0, Math.PI * 2);
      ctx.fill();

      // EV body
      ctx.fillStyle = '#00FFC8';
      ctx.beginPath();
      ctx.arc(currentNode.x, currentNode.y, 15, 0, Math.PI * 2);
      ctx.fill();

      // Battery indicator on EV
      const batteryPercentage = ev.battery / 100;
      ctx.fillStyle = batteryPercentage > 0.3 ? '#FFD700' : '#FF6B6B';
      ctx.fillRect(currentNode.x - 8, currentNode.y - 15, 16 * batteryPercentage, 4);

      ctx.strokeStyle = '#FFD700';
      ctx.lineWidth = 1;
      ctx.strokeRect(currentNode.x - 8, currentNode.y - 15, 16, 4);

      // EV label
      ctx.fillStyle = '#00FFC8';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('EV', currentNode.x, currentNode.y);
    }

    // Draw charging stops
    for (const nodeId of ev.path) {
      const node = nodes.find((n) => n.id === nodeId);
      if (node && node.type === 'charging') {
        // Charging station pulse
        const pulse = Math.sin(Date.now() / 500) * 0.5 + 0.5;
        ctx.fillStyle = `rgba(255, 215, 0, ${0.3 * pulse})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 25 + pulse * 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, [ev, nodes, width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="border border-cyan-500/30 rounded-lg bg-gradient-to-b from-slate-900 to-slate-950 absolute inset-0"
    />
  );
};
