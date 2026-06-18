import React from 'react';
import { TerminalContainer } from '../components/terminal/TerminalContainer';

export const TerminalView: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
    <h2 style={{ margin: '0', fontSize: '20px' }}>Terminal Global Activa</h2>
    <TerminalContainer />
  </div>
);