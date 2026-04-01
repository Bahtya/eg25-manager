import { invoke } from "@tauri-apps/api/core";
import type {
  ModemInfo,
  SmsMessage,
  SendSmsParams,
  LocationInfo,
  ConnectionStatus,
  SignalInfo,
  NetworkInfo,
  UssdResponse,
  VoiceCall,
} from "./types";

// Modem
export const getModemInfo = (): Promise<ModemInfo> =>
  invoke("get_modem_info");

// SMS
export const listSms = (): Promise<SmsMessage[]> => invoke("list_sms");
export const sendSms = (params: SendSmsParams): Promise<void> =>
  invoke("send_sms", { ...params });
export const deleteSms = (index: number): Promise<void> =>
  invoke("delete_sms", { index });

// Location
export const getLocation = (): Promise<LocationInfo> =>
  invoke("get_location");
export const enableGps = (): Promise<void> => invoke("enable_gps");
export const disableGps = (): Promise<void> => invoke("disable_gps");

// Data
export const getConnectionStatus = (): Promise<ConnectionStatus> =>
  invoke("get_connection_status");
export const connectData = (): Promise<void> => invoke("connect");
export const disconnectData = (): Promise<void> => invoke("disconnect");

// USSD
export const sendUssd = (code: string): Promise<UssdResponse> =>
  invoke("send_ussd", { code });

// Calls
export const createCall = (number: string): Promise<string> =>
  invoke("create_call", { number });
export const hangupCall = (callPath: string): Promise<void> =>
  invoke("hangup_call", { callPath });
export const acceptCall = (callPath: string): Promise<void> =>
  invoke("accept_call", { callPath });
export const listCalls = (): Promise<VoiceCall[]> => invoke("list_calls");
export const deleteCall = (callPath: string): Promise<void> =>
  invoke("delete_call", { callPath });

// Network
export const getSignalInfo = (): Promise<SignalInfo> =>
  invoke("get_signal_info");
export const getNetworkInfo = (): Promise<NetworkInfo> =>
  invoke("get_network_info");
