import { create } from "zustand";
import type { SmsMessage } from "../api/types";
import * as api from "../api/invoke";

interface SmsState {
  messages: SmsMessage[];
  threads: Map<string, SmsMessage[]>;
  loading: boolean;
  error: string | null;
  fetchMessages: () => Promise<void>;
  sendSms: (number: string, text: string) => Promise<void>;
  deleteSms: (index: number) => Promise<void>;
  addMessage: (msg: SmsMessage) => void;
}

function groupByNumber(messages: SmsMessage[]): Map<string, SmsMessage[]> {
  const map = new Map<string, SmsMessage[]>();
  for (const msg of messages) {
    const key = msg.number;
    const list = map.get(key) ?? [];
    list.push(msg);
    map.set(key, list);
  }
  return map;
}

export const useSmsStore = create<SmsState>((set, get) => ({
  messages: [],
  threads: new Map(),
  loading: false,
  error: null,
  fetchMessages: async () => {
    set({ loading: true, error: null });
    try {
      const messages = await api.listSms();
      const threads = groupByNumber(messages);
      set({ messages, threads, loading: false });
    } catch (e) {
      set({ error: String(e), loading: false });
    }
  },
  sendSms: async (number, text) => {
    await api.sendSms({ number, text });
    await get().fetchMessages();
  },
  deleteSms: async (index) => {
    await api.deleteSms(index);
    await get().fetchMessages();
  },
  addMessage: (msg) => {
    const messages = [...get().messages, msg];
    set({ messages, threads: groupByNumber(messages) });
  },
}));
