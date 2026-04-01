use crate::dbus::client::DBusClient;

#[tauri::command]
pub async fn get_modem_info() -> Result<crate::models::modem::ModemInfo, String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::modem::get_modem_info(client.connection(), &modem_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn list_modems() -> Result<Vec<crate::models::modem::ModemListEntry>, String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    client.enumerate_modems().await.map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn enable_modem() -> Result<(), String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::modem::enable_modem(client.connection(), &modem_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn reset_modem() -> Result<(), String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::modem::reset_modem(client.connection(), &modem_path)
        .await
        .map_err(|e| e.to_string())
}
