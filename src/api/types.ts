// Modem
export interface ModemInfo {
  path: string;
  manufacturer: string;
  model: string;
  revision: string;
  imei: string;
  device: string;
  power_state: number;
  signal_quality: number;
  access_tech: string;
  own_numbers: string[];
  enabled: boolean;
}

// SMS
export interface SmsMessage {
  index: number;
  number: string;
  text: string;
  timestamp: string;
  read: boolean;
  direction: "inbox" | "outbox";
  storage: string;
}

export interface SendSmsParams {
  number: string;
  text: string;
}

// Location / GPS
export interface LocationInfo {
  latitude: number;
  longitude: number;
  altitude: number;
  accuracy: number;
  timestamp: string;
  enabled: boolean;
}

// Data Connection
export interface ConnectionStatus {
  connected: boolean;
  interface_name: string;
  ip4_address: string;
  ip4_gateway: string;
  dns: string[];
  bitrate_rx: number;
  bitrate_tx: number;
}

// Network
export interface SignalInfo {
  signal_quality: number;
  access_tech: string;
  rssi?: number;
  rsrp?: number;
  rsrq?: number;
  snr?: number;
}

export interface NetworkInfo {
  operator_name: string;
  operator_code: string;
  registration: string;
  access_tech: string;
  roaming: boolean;
}

// USSD
export interface UssdResponse {
  response: string;
}

// Voice Call
export interface VoiceCall {
  path: string;
  number: string;
  direction: "Unknown" | "Incoming" | "Outgoing";
  state: "Unknown" | "RingingIn" | "RingingOut" | "Active" | "Held" | "Waiting" | "Terminated";
  duration: number | null;
  timestamp: string;
}

// Tauri Events
export type TauriEventMap = {
  "modem-added": ModemInfo;
  "modem-removed": { path: string };
  "sms-received": SmsMessage;
  "signal-changed": SignalInfo;
  "location-updated": LocationInfo;
  "connection-changed": ConnectionStatus;
  "network-changed": NetworkInfo;
};
