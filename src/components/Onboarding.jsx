import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../stores/useStore';

export default function Onboarding() {
  const show = useStore(s => s.showOnboarding);
  const dismiss = useStore(s => s.dismissOnboarding);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(12,16,24,0.85)',
            backdropFilter: 'blur(12px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000,
          }}
          onClick={dismiss}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            onClick={e => e.stopPropagation()}
            style={{
              width: 420, maxWidth: '90vw',
              background: 'var(--bg-panel)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: 32,
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <h1 style={{
                fontFamily: 'var(--font-display)', fontSize: 32,
                color: 'var(--gold)', fontWeight: 400,
                letterSpacing: '4px', marginBottom: 4,
              }}>GUILLOCHÉ</h1>
              <p style={{
                fontFamily: 'var(--font-mono)', fontSize: 10,
                color: 'var(--text-dim)', letterSpacing: '3px',
                textTransform: 'uppercase',
              }}>Intaglio Pattern Engine</p>
            </div>

            <div style={{
              fontFamily: 'var(--font-body)', fontSize: 15,
              color: 'var(--cream-dim)', lineHeight: 1.7,
              marginBottom: 24,
            }}>
              <p style={{ marginBottom: 12 }}>
                Generate the intricate spirograph-like patterns found on 
                <span style={{ color: 'var(--gold)' }}> banknotes</span>, 
                <span style={{ color: 'var(--silver)' }}> certificates</span>, and 
                <span style={{ color: '#4cc488' }}> security documents</span>.
              </p>
              <div style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 4, padding: 12,
                fontFamily: 'var(--font-mono)', fontSize: 11,
                color: 'var(--text-dim)', lineHeight: 1.8,
              }}>
                <div>◈ <span style={{ color: 'var(--cream)' }}>Choose a preset</span> or tweak parameters</div>
                <div>◇ <span style={{ color: 'var(--cream)' }}>Adjust geometry</span> — R, r, n, m, φ</div>
                <div>∿ <span style={{ color: 'var(--cream)' }}>Add wave modulation</span> for complexity</div>
                <div>◎ <span style={{ color: 'var(--cream)' }}>Layer & color</span> the composition</div>
                <div>⬇ <span style={{ color: 'var(--cream)' }}>Export SVG/PNG</span> for use</div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={dismiss}
              style={{
                width: '100%',
                padding: '10px',
                background: 'rgba(201,165,90,0.12)',
                border: '1px solid var(--gold-dim)',
                borderRadius: 4,
                fontFamily: 'var(--font-display)',
                fontSize: 16,
                color: 'var(--gold)',
                letterSpacing: '2px',
              }}
            >Begin Engraving</motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
