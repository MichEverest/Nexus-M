import React, { useEffect, useRef } from 'react';
import { Terminal } from 'xterm';
import { useAgentStore } from '../../store/useAgentStore';
import { useAgentCommand } from '../../hooks/useAgentCommand';

export const TerminalContainer: React.FC = () => {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermInstance = useRef<Terminal | null>(null);
  const { selectedAgentId, terminalLogs } = useAgentStore();
  const { sendCommand } = useAgentCommand();
  const inputBuffer = useRef<string>('');

  useEffect(() => {
    if (!terminalRef.current) return;

    const term = new Terminal({
      cursorBlink: true,
      theme: { background: '#09090b', foreground: '#10b981', cursor: '#10b981' },
      fontSize: 14,
      fontFamily: 'monospace'
    });

    term.open(terminalRef.current);
    term.writeln('\x1b[1;32m[+] Consola de comandos interactiva de Nexus-M habilitada.\x1b[0m');
    term.write('\r\nnexus-node:$ ');
    xtermInstance.current = term;

    const token = term.onData((data) => {
      const code = data.charCodeAt(0);
      if (code === 13) { // Enter
        term.write('\r\n');
        if (selectedAgentId && inputBuffer.current.trim()) {
          sendCommand(selectedAgentId, inputBuffer.current);
        }
        inputBuffer.current = '';
        term.write('nexus-node:$ ');
      } else if (code === 127) { // Backspace
        if (inputBuffer.current.length > 0) {
          inputBuffer.current = inputBuffer.current.slice(0, -1);
          term.write('\b \b');
        }
      } else {
        inputBuffer.current += data;
        term.write(data);
      }
    });

    return () => {
      token.dispose();
      term.dispose();
    };
  }, [selectedAgentId, sendCommand]);

  useEffect(() => {
    if (selectedAgentId && xtermInstance.current) {
      const logs = terminalLogs[selectedAgentId] || [];
      if (logs.length > 0) {
        xtermInstance.current.writeln(`\r\n${logs[logs.length - 1]}`);
        xtermInstance.current.write('nexus-node:$ ');
      }
    }
  }, [terminalLogs, selectedAgentId]);

  return <div ref={terminalRef} style={{ width: '100%', height: '320px', backgroundColor: '#09090b', padding: '10px', borderRadius: '6px', border: '1px solid #27272a' }} />;
};