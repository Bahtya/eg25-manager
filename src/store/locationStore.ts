import { create } from "zustand";
import type { LocationInfo } from "../api/types";
import * as api from "../api/invoke";

interface LocationState {
  location: LocationInfo | null;
  loading: boolean;
  error: string | null;
  fetchLocation: () => Promise<void>;
  enableGps: () => Promise<void>;
  disableGps: () => Promise<void>;
  setLocation: (loc: LocationInfo) => void;
}

export const useLocationStore = create<LocationState>((set, get) => ({
  location: null,
  loading: false,
  error: null,
  fetchLocation: async () => {
    set({ loading: true, error: null });
    try {
      const location = await api.getLocation();
      set({ location, loading: false });
    } catch (e) {
      set({ error: String(e), loading: false });
    }
  },
  enableGps: async () => {
    await api.enableGps();
    await get().fetchLocation();
  },
  disableGps: async () => {
    await api.disableGps();
    await get().fetchLocation();
  },
  setLocation: (location) => set({ location }),
}));
