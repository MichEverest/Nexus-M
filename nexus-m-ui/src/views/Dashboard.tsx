import React, { useEffect } from 'react';
import { useAgentStore } from '../store/useAgentStore';
import { useWebSocket } from '../context/WebSocketContext';
import { Card } from '../components/ui/CustomComponents';
import { MetricsChart } from '../components/dashboard/MetricsChart';

export const Dashboard: React.FC = () => {
  const { agents, selectedAgentId, selectAgent } = useAgentStore();
  const { sendMessage } = useWebSocket();
  const currentAgent = agents.find((a) => a.id === selectedAgentId);

  // Este useEffect sigue siendo el corazón: 
  // cada vez que cambia el ID seleccionado, el servidor se entera.
  useEffect(() => {
    if (selectedAgentId) {
      sendMessage({
        action: "subscribe",
        agent_id: selectedAgentId
      });
    }
  }, [selectedAgentId, sendMessage]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h4 style={{ color: '#a1a1aa', margin: '0' }}>Panel de Control / Agentes</h4>
        {agents.map((agent) => (
          <div 
            key={agent.id} 
            onClick={() => selectAgent(agent.id)} 
            style={{ 
              padding: '15px', 
              borderRadius: '8px', 
              border: selectedAgentId === agent.id ? '1px solid #10b981' : '1px solid #27272a', 
              backgroundColor: '#18181b', 
              cursor: 'pointer' 
            }}
          >
            <div style={{ color: '#34d399', fontFamily: 'monospace', fontWeight: 'bold' }}>{agent.hostname}</div>
            <div style={{ fontSize: '11px', color: '#71717a' }}>{agent.ip_address} | {agent.os_platform}</div>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                selectAgent(agent.id);
              }}
              style={{
                marginTop: '10px',
                width: '100%',
                padding: '8px',
                backgroundColor: selectedAgentId === agent.id ? '#059669' : '#27272a',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              {selectedAgentId === agent.id ? 'Conectado' : 'Conectar'}
            </button>
          </div>
        ))}
      </div>
      <div>
        <Card>
          <h3 style={{ margin: '0 0 15px 0' }}>Métricas en Vivo: {currentAgent?.hostname || 'Ningún nodo seleccionado'}</h3>
          <MetricsChart metrics={currentAgent?.metrics} />
        </Card>
      </div>
    </div>
  );
};