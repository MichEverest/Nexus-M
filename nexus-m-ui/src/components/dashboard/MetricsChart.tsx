import React from 'react';
import { AgentMetrics } from '../../store/useAgentStore';

export const MetricsChart: React.FC<{ metrics?: AgentMetrics }> = ({ metrics }) => {
  const cpu = metrics?.cpu_percent ?? 0;
  const ram = metrics ? Math.round((metrics.ram_used_mb / metrics.ram_total_mb) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'between', fontSize: '12px', color: '#a1a1aa', marginBottom: '4px' }}>
          <span>Consumo de CPU: {cpu}%</span>
        </div>
        <div style={{ width: '100%', height: '8px', backgroundColor: '#27272a', borderRadius: '4px' }}>
          <div style={{ width: `${cpu}%`, height: '100%', backgroundColor: '#10b981', borderRadius: '4px', transition: 'width 0.5s' }} />
        </div>
      </div>
      <div>
        <div style={{ display: 'flex', justifyContent: 'between', fontSize: '12px', color: '#a1a1aa', marginBottom: '4px' }}>
          <span>Uso de RAM: {ram}%</span>
        </div>
        <div style={{ width: '100%', height: '8px', backgroundColor: '#27272a', borderRadius: '4px' }}>
          <div style={{ width: `${ram}%`, height: '100%', backgroundColor: '#3b82f6', borderRadius: '4px', transition: 'width 0.5s' }} />
        </div>
      </div>
    </div>
  );
};