import { useEffect } from "react";
import { listen } from "@tauri-apps/api/event";
import type { TauriEventMap } from "../api/types";
import { useModemStore } from "../store/modemStore";
import { useSmsStore } from "../store/smsStore";
import { useLocationStore } from "../store/locationStore";
import { useNetworkStore } from "../store/networkStore";

type EventKey = keyof TauriEventMap;

export function useTauriEvents() {
  useEffect(() => {
    const unlisteners: Array<() => void> = [];

    async function setup() {
      const handlers: Array<[EventKey, (p: unknown) => void]> = [
        ["modem-added", (p) => useModemStore.getState().setModem(p as any)],
        ["modem-removed", () => useModemStore.getState().setModem(null)],
        ["sms-received", (p) => useSmsStore.getState().addMessage(p as any)],
        ["signal-changed", (p) => useNetworkStore.getState().setSignal(p as any)],
        ["location-updated", (p) => useLocationStore.getState().setLocation(p as any)],
        ["connection-changed", (p) => useNetworkStore.getState().setConnection(p as any)],
        ["network-changed", (p) => useNetworkStore.getState().setNetwork(p as any)],
      ];

      for (const [event, handler] of handlers) {
        const un = await listen(event, (e) => handler(e.payload));
        unlisteners.push(un);
      }
    }

    setup();
    return () => {
      for (const un of unlisteners) un();
    };
  }, []);
}
