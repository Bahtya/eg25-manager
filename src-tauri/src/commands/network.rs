use crate::dbus::client::DBusClient;
use crate::models::network::{NetworkInfo, SignalInfo};

#[tauri::command]
pub async fn get_signal_info() -> Result<SignalInfo, String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::signal::get_signal_info(client.connection(), &modem_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn get_network_info() -> Result<NetworkInfo, String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::network::get_network_info(client.connection(), &modem_path)
        .await
        .map_err(|e| e.to_string())
}
