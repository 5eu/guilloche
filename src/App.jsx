import React from 'react';
import Canvas from './components/Canvas';
import Controls from './components/Controls';
import ExportBar from './components/ExportBar';
import InfoBar from './components/InfoBar';
import Onboarding from './components/Onboarding';

export default function App() {
  return (
    <div style={{
      display: 'flex',
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
    }}>
      <div style={{ flex: 1, position: 'relative' }}>
        <InfoBar />
        <Canvas />
        <ExportBar />
      </div>
      <Controls />
      <Onboarding />
    </div>
  );
}
