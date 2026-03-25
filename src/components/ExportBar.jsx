import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../stores/useStore';
import { generateRosette, generateSvg, PALETTES } from '../engine/guilloche';

export default function ExportBar() {
  const [showToast, setShowToast] = useState(false);
  const params = useStore(s => s.params);
  const layerCount = useStore(s => s.layerCount);
  const palette = useStore(s => s.palette);
  const strokeWidth = useStore(s => s.strokeWidth);

  const exportSvg = () => {
    const layers = generateRosette(params, layerCount);
    const colors = PALETTES[palette]?.colors || PALETTES.gold.colors;
    const svg = generateSvg(layers, 800, 800, colors, strokeWidth);
    
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `guilloche-${Date.now()}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const exportPng = () => {
    const size = 2048;
    const offscreen = document.createElement('canvas');
    offscreen.width = size;
    offscreen.height = size;
    const ctx = offscreen.getContext('2d');
    
    // Background
    ctx.fillStyle = '#0c1018';
    ctx.fillRect(0, 0, size, size);
    
    const layers = generateRosette(params, layerCount);
    const colors = PALETTES[palette]?.colors || PALETTES.gold.colors;
    const scale = size / 520;
    
    ctx.save();
    ctx.translate(size / 2, size / 2);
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
    
    offscreen.toBlob(blob => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `guilloche-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(url);
    });
    
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <>
      <div style={{
        position: 'absolute', bottom: 16, left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', gap: 8, zIndex: 10,
      }}>
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={exportSvg}
          style={{
            padding: '8px 20px',
            background: 'rgba(201,165,90,0.12)',
            border: '1px solid var(--gold-dim)',
            borderRadius: 6,
            fontFamily: 'var(--font-mono)',
            fontSize: 12, fontWeight: 600,
            color: 'var(--gold)',
            letterSpacing: '1px',
            backdropFilter: 'blur(8px)',
          }}
        >⬇ SVG</motion.button>
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={exportPng}
          style={{
            padding: '8px 20px',
            background: 'rgba(143,164,184,0.12)',
            border: '1px solid rgba(143,164,184,0.3)',
            borderRadius: 6,
            fontFamily: 'var(--font-mono)',
            fontSize: 12, fontWeight: 600,
            color: 'var(--silver)',
            letterSpacing: '1px',
            backdropFilter: 'blur(8px)',
          }}
        >⬇ PNG 2048×</motion.button>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            style={{
              position: 'fixed', bottom: 70, left: '50%',
              transform: 'translateX(-50%)',
              padding: '8px 20px',
              background: 'rgba(42,140,90,0.2)',
              border: '1px solid rgba(42,140,90,0.4)',
              borderRadius: 6,
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: '#4cc488',
              zIndex: 100,
              backdropFilter: 'blur(8px)',
            }}
          >✓ Exported</motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
