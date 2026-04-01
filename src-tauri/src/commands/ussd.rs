use crate::dbus::client::DBusClient;
use crate::models::ussd::UssdResult;

#[tauri::command]
pub async fn send_ussd(code: String) -> Result<UssdResult, String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::ussd::send_ussd(client.connection(), &modem_path, &code)
        .await
        .map_err(|e| e.to_string())
}
