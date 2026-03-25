import React from 'react';
import useStore from '../stores/useStore';

export default function InfoBar() {
  const params = useStore(s => s.params);
  const layerCount = useStore(s => s.layerCount);

  return (
    <div style={{
      position: 'absolute', top: 12, left: 12,
      display: 'flex', gap: 12,
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      color: 'var(--text-dim)',
      letterSpacing: '0.5px',
      zIndex: 5,
    }}>
      <span>R={params.R.toFixed(0)}</span>
      <span>r={params.r.toFixed(0)}</span>
      <span>n={params.n}</span>
      <span>m={params.m}</span>
      <span>a={params.a.toFixed(0)}</span>
      <span>φ={params.phase.toFixed(1)}</span>
      <span>L={layerCount}</span>
      {params.waves > 0 && <span>W={params.waves}×{params.waveAmp.toFixed(1)}</span>}
    </div>
  );
}
