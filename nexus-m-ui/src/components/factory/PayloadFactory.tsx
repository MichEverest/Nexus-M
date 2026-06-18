import React, { useState } from 'react';
import { Card, Button } from '../ui/CustomComponents';

export const PayloadFactory: React.FC = () => {
  const [os, setOs] = useState('linux');

  const handleBuild = async () => {
    await fetch('http://localhost:8000/api/v1/payloads/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ platform: os, lhost: '127.0.0.1', lport: 4444 })
    });
    alert(`Solicitud enviada para compilar binario de pruebas en: ${os}`);
  };

  return (
    <Card>
      <h3 style={{ color: '#34d399', margin: '0 0 15px 0' }}>Fábrica de Payloads Diagnósticos</h3>
      <select value={os} onChange={(e) => setOs(e.target.value)} style={{ width: '100%', padding: '10px', backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '6px', color: '#fff', marginBottom: '15px' }}>
        <option value="linux">Linux ELF</option>
        <option value="windows">Windows PE (.exe)</option>
      </select>
      <Button onClick={handleBuild}>Generar Agente de Monitoreo</Button>
    </Card>
  );
};