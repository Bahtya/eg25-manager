use crate::dbus::client::DBusClient;
use crate::models::voice::VoiceCall;

#[tauri::command]
pub async fn create_call(number: String) -> Result<String, String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::voice::create_call(client.connection(), &modem_path, &number)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn hangup_call(call_path: String) -> Result<(), String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    crate::dbus::voice::hangup_call(client.connection(), &call_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn accept_call(call_path: String) -> Result<(), String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    crate::dbus::voice::accept_call(client.connection(), &call_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn list_calls() -> Result<Vec<VoiceCall>, String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::voice::list_calls(client.connection(), &modem_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn delete_call(call_path: String) -> Result<(), String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::voice::delete_call(client.connection(), &modem_path, &call_path)
        .await
        .map_err(|e| e.to_string())
}
