use crate::dbus::client::DBusClient;
use crate::models::sms::{SendSmsRequest, SmsMessage};

#[tauri::command]
pub async fn list_sms() -> Result<Vec<SmsMessage>, String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::messaging::list_sms(client.connection(), &modem_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn send_sms(request: SendSmsRequest) -> Result<(), String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::messaging::send_sms(client.connection(), &modem_path, &request.number, &request.text)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn delete_sms(sms_path: String) -> Result<(), String> {
    let client = DBusClient::new().await.map_err(|e| e.to_string())?;
    let modem_path = client.get_first_modem_path().await.map_err(|e| e.to_string())?;
    crate::dbus::messaging::delete_sms(client.connection(), &modem_path, &sms_path)
        .await
        .map_err(|e| e.to_string())
}
