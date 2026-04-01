use crate::dbus::client::DBusClient;
use crate::models::data::ConnectionInfo;

#[tauri::command]
pub async fn get_connection_status() -> Result<ConnectionInfo, String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::simple::get_connection_status(client.connection(), &modem_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn connect(apn: Option<String>) -> Result<(), String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::simple::connect(
        client.connection(),
        &modem_path,
        apn.as_deref(),
    )
    .await
    .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn disconnect() -> Result<(), String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::simple::disconnect(client.connection(), &modem_path)
        .await
        .map_err(|e| e.to_string())
}
