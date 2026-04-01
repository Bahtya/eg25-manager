import { create } from "zustand";
import type { ModemInfo } from "../api/types";
import * as api from "../api/invoke";

interface ModemState {
  modem: ModemInfo | null;
  loading: boolean;
  error: string | null;
  fetchModem: () => Promise<void>;
  setModem: (modem: ModemInfo | null) => void;
}

export const useModemStore = create<ModemState>((set) => ({
  modem: null,
  loading: false,
  error: null,
  fetchModem: async () => {
    set({ loading: true, error: null });
    try {
      const modem = await api.getModemInfo();
      set({ modem, loading: false });
    } catch (e) {
      set({ error: String(e), loading: false });
    }
  },
  setModem: (modem) => set({ modem }),
}));
