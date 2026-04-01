import { useEffect } from "react";
import { useModemStore } from "../store/modemStore";

export function useModem() {
  const { modem, loading, error, fetchModem } = useModemStore();

  useEffect(() => {
    fetchModem();
  }, [fetchModem]);

  return { modem, loading, error, refresh: fetchModem };
}
