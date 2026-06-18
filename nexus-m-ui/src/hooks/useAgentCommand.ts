import { useWebSocket } from '../context/WebSocketContext';

export const useAgentCommand = () => {
  // Ahora extraemos 'ws' del objeto que devuelve el contexto
  const { ws } = useWebSocket();

  const sendCommand = (targetAgentId: string, commandString: string) => {
    // Verificamos que 'ws' exista y esté abierto
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      console.error('[-] WebSocket inactivo.');
      return false;
    }

    const payload = {
      action: 'execute',
      target: targetAgentId,
      command: commandString
    };

    ws.send(JSON.stringify(payload));
    return true;
  };

  return { sendCommand };
};