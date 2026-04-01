import { create } from "zustand";
import type { SignalInfo, NetworkInfo, ConnectionStatus } from "../api/types";
import * as api from "../api/invoke";

interface NetworkState {
  signal: SignalInfo | null;
  network: NetworkInfo | null;
  connection: ConnectionStatus | null;
  loading: boolean;
  error: string | null;
  fetchSignal: () => Promise<void>;
  fetchNetwork: () => Promise<void>;
  fetchConnection: () => Promise<void>;
  fetchAll: () => Promise<void>;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  setSignal: (s: SignalInfo) => void;
  setNetwork: (n: NetworkInfo) => void;
  setConnection: (c: ConnectionStatus) => void;
}

export const useNetworkStore = create<NetworkState>((set, get) => ({
  signal: null,
  network: null,
  connection: null,
  loading: false,
  error: null,
  fetchSignal: async () => {
    try {
      const signal = await api.getSignalInfo();
      set({ signal });
    } catch (e) {
      set({ error: String(e) });
    }
  },
  fetchNetwork: async () => {
    try {
      const network = await api.getNetworkInfo();
      set({ network });
    } catch (e) {
      set({ error: String(e) });
    }
  },
  fetchConnection: async () => {
    try {
      const connection = await api.getConnectionStatus();
      set({ connection });
    } catch (e) {
      set({ error: String(e) });
    }
  },
  fetchAll: async () => {
    set({ loading: true, error: null });
    await Promise.all([
      get().fetchSignal(),
      get().fetchNetwork(),
      get().fetchConnection(),
    ]);
    set({ loading: false });
  },
  connect: async () => {
    await api.connectData();
    await get().fetchConnection();
  },
  disconnect: async () => {
    await api.disconnectData();
    await get().fetchConnection();
  },
  setSignal: (signal) => set({ signal }),
  setNetwork: (network) => set({ network }),
  setConnection: (connection) => set({ connection }),
}));
