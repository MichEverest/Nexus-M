import React, { useState } from 'react';
import { WebSocketProvider } from './context/WebSocketContext';
import { Dashboard } from './views/Dashboard';
import { TerminalView } from './views/terminalView';
import { PayloadFactoryView } from './views/payloadFactory';
import { FileManager } from './views/fileManager';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'terminal' | 'factory' | 'files'>('dashboard');

  return (
    <WebSocketProvider>
      <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#09090b', color: '#f4f4f5', fontFamily: 'sans-serif' }}>
        <aside style={{ width: '240px', backgroundColor: '#18181b', borderRight: '1px solid #27272a', padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ color: '#10b981', margin: '0', fontSize: '18px', letterSpacing: '1px' }}>NEXUS-M C2</h2>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {(['dashboard', 'terminal', 'factory', 'files'] as const).map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{ textAlign: 'left', padding: '10px', borderRadius: '6px', border: 'none', backgroundColor: activeTab === tab ? '#27272a' : 'transparent', color: activeTab === tab ? '#10b981' : '#a1a1aa', cursor: 'pointer', textTransform: 'capitalize', fontSize: '14px' }}>
                {tab}
              </button>
            ))}
          </nav>
        </aside>
        <main style={{ flex: '1', padding: '40px' }}>
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'terminal' && <TerminalView />}
          {activeTab === 'factory' && <PayloadFactoryView />}
          {activeTab === 'files' && <FileManager />}
        </main>
      </div>
    </WebSocketProvider>
  );
}