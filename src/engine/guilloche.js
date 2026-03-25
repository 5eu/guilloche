/**
 * Guilloché Pattern Engine
 * 
 * Generates intricate spirograph-like patterns using parametric equations.
 * Based on the mathematics behind security printing patterns on banknotes.
 * 
 * Core equation (Rose/Spirograph hybrid):
 *   x(t) = R·cos(t) + r·cos(n·t) + a·cos(m·t + φ)
 *   y(t) = R·sin(t) + r·sin(n·t) + a·sin(m·t + φ)
 * 
 * Where additional wave modulation creates the characteristic guilloche complexity.
 */

// Generate a single guilloche curve as array of [x,y] points
export function generateCurve(params, steps = 3600) {
  const {
    R = 200,       // Major radius
    r = 80,        // Minor radius
    n = 7,         // Frequency ratio 1
    m = 13,        // Frequency ratio 2
    a = 30,        // Amplitude of third harmonic
    phase = 0,     // Phase offset (radians)
    waves = 0,     // Radial wave count
    waveAmp = 0,   // Radial wave amplitude
    loops = 1,     // Number of full rotations
  } = params;

  const points = [];
  const totalAngle = Math.PI * 2 * loops;

  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * totalAngle;
    
    // Base spirograph
    let x = R * Math.cos(t) + r * Math.cos(n * t) + a * Math.cos(m * t + phase);
    let y = R * Math.sin(t) + r * Math.sin(n * t) + a * Math.sin(m * t + phase);
    
    // Radial wave modulation
    if (waves > 0 && waveAmp > 0) {
      const angle = Math.atan2(y, x);
      const radius = Math.sqrt(x * x + y * y);
      const waveOffset = waveAmp * Math.sin(waves * t);
      const newRadius = radius + waveOffset;
      x = newRadius * Math.cos(angle + waveOffset * 0.002);
      y = newRadius * Math.sin(angle + waveOffset * 0.002);
    }
    
    points.push([x, y]);
  }
  
  return points;
}

// Generate a rosette (overlapping guilloche curves)
export function generateRosette(params, layerCount = 5) {
  const layers = [];
  for (let i = 0; i < layerCount; i++) {
    const phaseShift = (i / layerCount) * Math.PI * 2;
    const layerParams = {
      ...params,
      phase: params.phase + phaseShift,
      R: params.R * (1 - i * 0.03),
    };
    layers.push(generateCurve(layerParams));
  }
  return layers;
}

// Generate a border pattern (linear guilloche)
export function generateBorder(params, width = 600, height = 80) {
  const { freq1 = 12, freq2 = 5, amp1 = 30, amp2 = 15, phase = 0 } = params;
  const points = [];
  const steps = 1000;
  
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2 * freq1;
    const x = (i / steps) * width;
    const y = height / 2 + amp1 * Math.sin(t + phase) + amp2 * Math.sin(freq2 * t);
    points.push([x, y]);
  }
  
  return points;
}

// Convert points to SVG path data
export function pointsToSvgPath(points) {
  if (points.length === 0) return '';
  let d = `M ${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`;
  for (let i = 1; i < points.length; i++) {
    d += ` L ${points[i][0].toFixed(2)} ${points[i][1].toFixed(2)}`;
  }
  return d;
}

// Generate full SVG string for export
export function generateSvg(layers, width, height, colors, strokeWidth = 0.5) {
  const cx = width / 2;
  const cy = height / 2;
  
  let paths = '';
  layers.forEach((points, i) => {
    const color = colors[i % colors.length];
    const translated = points.map(([x, y]) => [x + cx, y + cy]);
    const d = pointsToSvgPath(translated);
    paths += `  <path d="${d}" fill="none" stroke="${color}" stroke-width="${strokeWidth}" opacity="0.8"/>\n`;
  });
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#0c1018"/>
${paths}</svg>`;
}

// Preset configurations
export const PRESETS = {
  classic: {
    name: 'Classic Rosette',
    desc: 'Traditional banknote center pattern',
    params: { R: 180, r: 72, n: 7, m: 13, a: 25, phase: 0, waves: 0, waveAmp: 0, loops: 1 },
    layers: 8,
    palette: 'gold',
  },
  currency: {
    name: 'Currency Wave',
    desc: 'Undulating wave pattern from paper money',
    params: { R: 160, r: 95, n: 5, m: 11, a: 40, phase: 0.3, waves: 3, waveAmp: 8, loops: 1 },
    layers: 6,
    palette: 'emerald',
  },
  certificate: {
    name: 'Certificate Seal',
    desc: 'Formal document seal pattern',
    params: { R: 200, r: 50, n: 11, m: 17, a: 18, phase: 0, waves: 5, waveAmp: 5, loops: 1 },
    layers: 12,
    palette: 'silver',
  },
  passport: {
    name: 'Passport Mesh',
    desc: 'Dense interlocking mesh pattern',
    params: { R: 150, r: 110, n: 3, m: 19, a: 35, phase: 0.7, waves: 7, waveAmp: 12, loops: 2 },
    layers: 5,
    palette: 'burgundy',
  },
  bond: {
    name: 'Treasury Bond',
    desc: 'Ornate treasury-style flourish',
    params: { R: 190, r: 65, n: 9, m: 23, a: 22, phase: 1.2, waves: 0, waveAmp: 0, loops: 1 },
    layers: 10,
    palette: 'gold',
  },
  watermark: {
    name: 'Watermark Ghost',
    desc: 'Subtle watermark-style pattern',
    params: { R: 170, r: 85, n: 4, m: 9, a: 45, phase: 0, waves: 2, waveAmp: 6, loops: 1 },
    layers: 4,
    palette: 'ghost',
  },
};

export const PALETTES = {
  gold: {
    name: 'Intaglio Gold',
    colors: ['#c9a55a', '#b8943f', '#d4b56c', '#a88830', '#dfc87e'],
  },
  silver: {
    name: 'Steel Engraving',
    colors: ['#8fa4b8', '#7a92a8', '#a4b8cc', '#6b8098', '#b8cce0'],
  },
  emerald: {
    name: 'Federal Reserve',
    colors: ['#2a8c5a', '#1e6b42', '#38a86e', '#165530', '#4cc488'],
  },
  burgundy: {
    name: 'Passport Burgundy',
    colors: ['#8b2252', '#6e1a40', '#a42a66', '#52122e', '#c0387a'],
  },
  ghost: {
    name: 'Watermark',
    colors: ['rgba(200,190,170,0.15)', 'rgba(200,190,170,0.1)', 'rgba(200,190,170,0.2)', 'rgba(200,190,170,0.08)', 'rgba(200,190,170,0.12)'],
  },
  copper: {
    name: 'Copperplate',
    colors: ['#b87333', '#a06028', '#cc843e', '#8a5020', '#dda050'],
  },
};
