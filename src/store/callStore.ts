import { create } from "zustand";

interface CallState {
  activeCall: {
    path: string;
    number: string;
    direction: "incoming" | "outgoing";
    state: "ringing" | "active" | "held" | "waiting";
    duration: number;
    timestamp: string;
  } | null;
  callLog: {
    number: string;
    direction: "incoming" | "outgoing";
    duration: number;
    timestamp: string;
  }[];
  dialNumber: string;
  loading: boolean;
  error: string | null;
  setDialNumber: (number: string) => void;
  makeCall: (number: string) => Promise<void>;
  hangup: () => Promise<void>;
  acceptCall: () => Promise<void>;
  clearError: () => void;
}

export const useCallStore = create<CallState>((set, get) => ({
  activeCall: null,
  callLog: [],
  dialNumber: "",
  loading: false,
  error: null,
  setDialNumber: (number) => set({ dialNumber: number }),
  makeCall: async (number) => {
    set({ loading: true, error: null });
    try {
      const { invoke } = await import("@tauri-apps/api/core");
      await invoke("start_call", { number });
      set({
        activeCall: {
          path: "",
          number,
          direction: "outgoing",
          state: "ringing",
          duration: 0,
          timestamp: new Date().toISOString(),
        },
        loading: false,
      });
    } catch (e) {
      set({ error: String(e), loading: false });
    }
  },
  hangup: async () => {
    const { activeCall } = get();
    if (!activeCall) return;
    set({ loading: true, error: null });
    try {
      const { invoke } = await import("@tauri-apps/api/core");
      await invoke("hangup_call", { callPath: activeCall.path });
      set((state) => ({
        activeCall: null,
        callLog: [
          ...state.callLog,
          {
            number: activeCall.number,
            direction: activeCall.direction,
            duration: activeCall.duration,
            timestamp: activeCall.timestamp,
          },
        ],
        loading: false,
      }));
    } catch (e) {
      set({ error: String(e), loading: false });
    }
  },
  acceptCall: async () => {
    const { activeCall } = get();
    if (!activeCall) return;
    set({ loading: true, error: null });
    try {
      const { invoke } = await import("@tauri-apps/api/core");
      await invoke("accept_call", { callPath: activeCall.path });
      set({
        activeCall: { ...activeCall, state: "active" },
        loading: false,
      });
    } catch (e) {
      set({ error: String(e), loading: false });
    }
  },
  clearError: () => set({ error: null }),
}));
