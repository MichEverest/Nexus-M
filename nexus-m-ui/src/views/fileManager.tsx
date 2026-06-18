import React from 'react';
import { Card } from '../components/ui/CustomComponents';

export const FileManager: React.FC = () => (
  <Card>
    <h3 style={{ margin: '0 0 10px 0' }}>Explorador de Ficheros Remotos</h3>
    <p style={{ fontSize: '13px', color: '#71717a', margin: '0' }}>No se han exfiltrado o recuperado logs en la sesión actual.</p>
  </Card>
);