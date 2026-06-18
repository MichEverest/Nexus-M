import { create } from 'zustand';

export interface AgentMetrics {
  cpu_percent: number;
  ram_used_mb: number;
  ram_total_mb: number;
  disk_percent: number;
}

export interface Agent {
  id: string;
  hostname: string;
  ip_address: string;
  os_platform: string;
  status: 'ONLINE' | 'OFFLINE';
  metrics?: AgentMetrics;
}

interface AgentStore {
  agents: Agent[];
  selectedAgentId: string | null;
  terminalLogs: Record<string, string[]>;
  setAgents: (agents: Agent[]) => void;
  updateAgentMetrics: (agentId: string, metrics: AgentMetrics) => void;
  addTerminalLog: (agentId: string, log: string) => void;
  selectAgent: (id: string | null) => void;
}

export const useAgentStore = create<AgentStore>((set) => ({
  agents: [],
  selectedAgentId: null,
  terminalLogs: {},
  setAgents: (agents) => set({ agents }),
  updateAgentMetrics: (agentId, metrics) => set((state) => ({
    agents: state.agents.map((a) => 
      a.id === agentId ? { ...a, status: 'ONLINE', metrics } : a
    )
  })),
  addTerminalLog: (agentId, log) => set((state) => ({
    terminalLogs: {
      ...state.terminalLogs,
      [agentId]: [...(state.terminalLogs[agentId] || []), log]
    }
  })),
  selectAgent: (id) => set({ selectedAgentId: id }),
}));