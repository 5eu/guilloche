import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../stores/useStore';
import { PRESETS, PALETTES } from '../engine/guilloche';

function Slider({ label, value, min, max, step = 1, onChange, unit = '' }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        marginBottom: 3,
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 11,
          color: 'var(--cream-dim)', letterSpacing: '0.5px',
          textTransform: 'uppercase',
        }}>{label}</span>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 12,
          color: 'var(--gold)', fontWeight: 600,
        }}>{typeof value === 'number' ? value.toFixed(step < 1 ? 1 : 0) : value}{unit}</span>
      </div>
      <input
        type="range"
        min={min} max={max} step={step}
        value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
      />
    </div>
  );
}

function Section({ title, children, icon }) {
  return (
    <div style={{
      marginBottom: 16,
      borderBottom: '1px solid var(--border)',
      paddingBottom: 14,
    }}>
      <h3 style={{
        fontFamily: 'var(--font-display)', fontSize: 14,
        color: 'var(--gold)', marginBottom: 10,
        letterSpacing: '1px', fontWeight: 400,
      }}>
        {icon && <span style={{ marginRight: 6 }}>{icon}</span>}
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function Controls() {
  const params = useStore(s => s.params);
  const layerCount = useStore(s => s.layerCount);
  const palette = useStore(s => s.palette);
  const strokeWidth = useStore(s => s.strokeWidth);
  const rotation = useStore(s => s.rotation);
  const animating = useStore(s => s.animating);
  const animSpeed = useStore(s => s.animSpeed);
  const showGrid = useStore(s => s.showGrid);
  const activePreset = useStore(s => s.activePreset);
  
  const setParam = useStore(s => s.setParam);
  const setLayerCount = useStore(s => s.setLayerCount);
  const setPalette = useStore(s => s.setPalette);
  const setStrokeWidth = useStore(s => s.setStrokeWidth);
  const setRotation = useStore(s => s.setRotation);
  const toggleAnimation = useStore(s => s.toggleAnimation);
  const setAnimSpeed = useStore(s => s.setAnimSpeed);
  const toggleGrid = useStore(s => s.toggleGrid);
  const loadPreset = useStore(s => s.loadPreset);
  const randomize = useStore(s => s.randomize);

  return (
    <div style={{
      width: 280,
      height: '100%',
      background: 'var(--bg-panel)',
      borderLeft: '1px solid var(--border)',
      overflowY: 'auto',
      padding: '16px 14px',
      flexShrink: 0,
    }}>
      {/* Header */}
      <div style={{
        textAlign: 'center', marginBottom: 16,
        borderBottom: '1px solid var(--border)',
        paddingBottom: 12,
      }}>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontSize: 20,
          color: 'var(--gold)', fontWeight: 400,
          letterSpacing: '3px', marginBottom: 2,
        }}>GUILLOCHÉ</h2>
        <p style={{
          fontFamily: 'var(--font-mono)', fontSize: 9,
          color: 'var(--text-dim)', letterSpacing: '2px',
          textTransform: 'uppercase',
        }}>Intaglio Pattern Engine</p>
      </div>

      {/* Presets */}
      <Section title="Presets" icon="◈">
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: 5,
        }}>
          {Object.entries(PRESETS).map(([key, preset]) => (
            <motion.button
              key={key}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => loadPreset(key)}
              style={{
                padding: '6px 8px',
                background: activePreset === key ? 'rgba(201,165,90,0.15)' : 'var(--bg-card)',
                border: `1px solid ${activePreset === key ? 'var(--gold-dim)' : 'var(--border)'}`,
                borderRadius: 4,
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: activePreset === key ? 'var(--gold)' : 'var(--text-dim)',
                textAlign: 'left',
                transition: 'all 0.2s',
              }}
            >
              <div style={{ fontWeight: 600 }}>{preset.name}</div>
            </motion.button>
          ))}
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={randomize}
          style={{
            width: '100%', marginTop: 8,
            padding: '7px',
            background: 'rgba(139,34,82,0.15)',
            border: '1px solid rgba(139,34,82,0.3)',
            borderRadius: 4,
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'var(--burgundy)',
            letterSpacing: '1px',
          }}
        >⚄ RANDOMIZE</motion.button>
      </Section>

      {/* Geometry */}
      <Section title="Geometry" icon="◇">
        <Slider label="Major R" value={params.R} min={50} max={250} onChange={v => setParam('R', v)} />
        <Slider label="Minor r" value={params.r} min={10} max={200} onChange={v => setParam('r', v)} />
        <Slider label="Freq n" value={params.n} min={1} max={30} onChange={v => setParam('n', v)} />
        <Slider label="Freq m" value={params.m} min={1} max={30} onChange={v => setParam('m', v)} />
        <Slider label="Amp a" value={params.a} min={0} max={80} onChange={v => setParam('a', v)} />
        <Slider label="Phase φ" value={params.phase} min={0} max={6.28} step={0.1} onChange={v => setParam('phase', v)} />
        <Slider label="Loops" value={params.loops} min={1} max={5} onChange={v => setParam('loops', v)} />
      </Section>

      {/* Modulation */}
      <Section title="Wave Modulation" icon="∿">
        <Slider label="Wave Count" value={params.waves} min={0} max={20} onChange={v => setParam('waves', v)} />
        <Slider label="Wave Amp" value={params.waveAmp} min={0} max={30} step={0.5} onChange={v => setParam('waveAmp', v)} />
      </Section>

      {/* Rendering */}
      <Section title="Rendering" icon="◎">
        <Slider label="Layers" value={layerCount} min={1} max={20} onChange={setLayerCount} />
        <Slider label="Stroke" value={strokeWidth} min={0.1} max={3} step={0.1} onChange={setStrokeWidth} />
        <Slider label="Rotation" value={rotation} min={0} max={360} unit="°" onChange={setRotation} />
        
        <div style={{ marginTop: 8 }}>
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: 11,
            color: 'var(--cream-dim)', letterSpacing: '0.5px',
            textTransform: 'uppercase', marginRight: 8,
          }}>Palette</span>
          <select value={palette} onChange={e => setPalette(e.target.value)}>
            {Object.entries(PALETTES).map(([key, p]) => (
              <option key={key} value={key}>{p.name}</option>
            ))}
          </select>
        </div>
      </Section>

      {/* Animation */}
      <Section title="Animation" icon="↻">
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleAnimation}
            style={{
              padding: '6px 16px',
              background: animating ? 'rgba(201,165,90,0.2)' : 'var(--bg-card)',
              border: `1px solid ${animating ? 'var(--gold-dim)' : 'var(--border)'}`,
              borderRadius: 4,
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: animating ? 'var(--gold)' : 'var(--text-dim)',
            }}
          >{animating ? '⏸ PAUSE' : '▶ PLAY'}</motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleGrid}
            style={{
              padding: '6px 12px',
              background: showGrid ? 'rgba(143,164,184,0.15)' : 'var(--bg-card)',
              border: `1px solid ${showGrid ? 'var(--silver)' : 'var(--border)'}`,
              borderRadius: 4,
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: showGrid ? 'var(--silver)' : 'var(--text-dim)',
            }}
          >⊞ GRID</motion.button>
        </div>
        {animating && (
          <Slider label="Speed" value={animSpeed} min={0.1} max={2} step={0.1} onChange={setAnimSpeed} />
        )}
      </Section>
    </div>
  );
}
