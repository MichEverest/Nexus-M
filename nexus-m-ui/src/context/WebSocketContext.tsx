import React, { createContext, useContext, useEffect, useRef } from 'react';
import { useAgentStore } from '../store/useAgentStore';

interface WebSocketContextType {
  ws: WebSocket | null;
  sendMessage: (data: any) => void;
}

const WebSocketContext = createContext<WebSocketContextType | null>(null);

export const WebSocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const socketRef = useRef<WebSocket | null>(null);
  const { updateAgentMetrics, addTerminalLog } = useAgentStore();

  const sendMessage = (data: any) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify(data));
    }
  };

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8000/ws');
    socketRef.current = ws;

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      
      if (message.type === 'telemetry_update') {
        updateAgentMetrics(message.agent_id, message.metrics.telemetry);
      } else if (message.type === 'command_result') {
        addTerminalLog(message.agent_id, message.output);
      }
    };

    ws.onclose = () => console.log('[-] Conexión WebSocket finalizada con el C2.');

    return () => ws.close();
  }, [updateAgentMetrics, addTerminalLog]);

  return (
    <WebSocketContext.Provider value={{ ws: socketRef.current, sendMessage }}>
      {children}
    </WebSocketContext.Provider>
  );
};

export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket debe ser usado dentro de un WebSocketProvider');
  }
  return context;
};