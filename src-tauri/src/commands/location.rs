use crate::dbus::client::DBusClient;
use crate::models::location::{GpsStatus, LocationInfo};

#[tauri::command]
pub async fn get_location() -> Result<LocationInfo, String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::location::get_location(client.connection(), &modem_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn enable_gps() -> Result<(), String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::location::enable_gps(client.connection(), &modem_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn disable_gps() -> Result<(), String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::location::disable_gps(client.connection(), &modem_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn get_gps_status() -> Result<GpsStatus, String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::location::get_gps_status(client.connection(), &modem_path)
        .await
        .map_err(|e| e.to_string())
}
