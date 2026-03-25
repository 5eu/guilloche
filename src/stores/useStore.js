import { create } from 'zustand';
import { PRESETS, PALETTES } from '../engine/guilloche';

const defaultPreset = PRESETS.classic;

const useStore = create((set, get) => ({
  // Pattern parameters
  params: { ...defaultPreset.params },
  layerCount: defaultPreset.layers,
  palette: defaultPreset.palette,
  strokeWidth: 0.5,
  rotation: 0,
  animating: false,
  animSpeed: 0.3,
  showGrid: false,
  
  // UI state
  activePreset: 'classic',
  showOnboarding: true,
  
  // Actions
  setParam: (key, value) => set(state => ({
    params: { ...state.params, [key]: value },
    activePreset: null,
  })),
  
  setLayerCount: (n) => set({ layerCount: n, activePreset: null }),
  setPalette: (p) => set({ palette: p }),
  setStrokeWidth: (w) => set({ strokeWidth: w }),
  setRotation: (r) => set({ rotation: r }),
  toggleAnimation: () => set(state => ({ animating: !state.animating })),
  setAnimSpeed: (s) => set({ animSpeed: s }),
  toggleGrid: () => set(state => ({ showGrid: !state.showGrid })),
  
  loadPreset: (key) => {
    const preset = PRESETS[key];
    if (!preset) return;
    set({
      params: { ...preset.params },
      layerCount: preset.layers,
      palette: preset.palette,
      activePreset: key,
    });
  },
  
  randomize: () => {
    const R = 120 + Math.random() * 100;
    const r = 30 + Math.random() * 100;
    const n = Math.floor(3 + Math.random() * 20);
    const m = Math.floor(5 + Math.random() * 25);
    const a = 10 + Math.random() * 50;
    const phase = Math.random() * Math.PI * 2;
    const waves = Math.floor(Math.random() * 10);
    const waveAmp = Math.random() * 15;
    const loops = Math.random() > 0.7 ? 2 : 1;
    const layers = Math.floor(3 + Math.random() * 10);
    const paletteKeys = Object.keys(PALETTES);
    const palette = paletteKeys[Math.floor(Math.random() * paletteKeys.length)];
    
    set({
      params: { R, r, n, m, a, phase, waves, waveAmp, loops },
      layerCount: layers,
      palette,
      activePreset: null,
    });
  },
  
  dismissOnboarding: () => set({ showOnboarding: false }),
}));

export default useStore;
