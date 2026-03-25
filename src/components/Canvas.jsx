import React, { useRef, useEffect, useCallback } from 'react';
import useStore from '../stores/useStore';
import { generateRosette, PALETTES } from '../engine/guilloche';

export default function Canvas() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const rotationRef = useRef(0);
  
  const params = useStore(s => s.params);
  const layerCount = useStore(s => s.layerCount);
  const palette = useStore(s => s.palette);
  const strokeWidth = useStore(s => s.strokeWidth);
  const rotation = useStore(s => s.rotation);
  const animating = useStore(s => s.animating);
  const animSpeed = useStore(s => s.animSpeed);
  const showGrid = useStore(s => s.showGrid);

  const draw = useCallback((ctx, w, h, rot) => {
    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, w * dpr, h * dpr);
    
    const cx = (w * dpr) / 2;
    const cy = (h * dpr) / 2;
    const scale = Math.min(w, h) / 520 * dpr;
    
    // Grid
    if (showGrid) {
      ctx.strokeStyle = 'rgba(201,165,90,0.06)';
      ctx.lineWidth = 0.5;
      const gridSize = 40 * scale;
      for (let x = cx % gridSize; x < w * dpr; x += gridSize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h * dpr); ctx.stroke();
      }
      for (let y = cy % gridSize; y < h * dpr; y += gridSize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w * dpr, y); ctx.stroke();
      }
      // Crosshair
      ctx.strokeStyle = 'rgba(201,165,90,0.12)';
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h * dpr); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w * dpr, cy); ctx.stroke();
    }
    
    // Generate layers
    const layers = generateRosette(params, layerCount);
    const colors = PALETTES[palette]?.colors || PALETTES.gold.colors;
    
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.scale(scale, scale);
    
    layers.forEach((points, i) => {
      const color = colors[i % colors.length];
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = strokeWidth / scale;
      ctx.globalAlpha = palette === 'ghost' ? 1 : 0.7 + (i / layers.length) * 0.3;
      
      for (let j = 0; j < points.length; j++) {
        const [x, y] = points[j];
        if (j === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    
    ctx.restore();
    
    // Center dot
    ctx.fillStyle = 'rgba(201,165,90,0.3)';
    ctx.beginPath();
    ctx.arc(cx, cy, 2 * dpr, 0, Math.PI * 2);
    ctx.fill();
  }, [params, layerCount, palette, strokeWidth, showGrid]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
    };
    
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    
    if (animating) {
      let frame;
      const animate = () => {
        rotationRef.current += animSpeed * 0.005;
        draw(ctx, w, h, rotationRef.current);
        frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(frame);
    } else {
      rotationRef.current = rotation * Math.PI / 180;
      draw(ctx, w, h, rotationRef.current);
    }
  }, [params, layerCount, palette, strokeWidth, rotation, animating, animSpeed, showGrid, draw]);

  return (
    <div style={{
      flex: 1,
      position: 'relative',
      background: 'var(--bg)',
      overflow: 'hidden',
    }}>
      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.4) 100%)',
        pointerEvents: 'none', zIndex: 1,
      }} />
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
    </div>
  );
}
