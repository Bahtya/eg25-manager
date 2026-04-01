use crate::models::sms::{SmsDirection, SmsMessage, SmsState};

const MM_SERVICE: &str = "org.freedesktop.ModemManager1";
const MSG_IFACE: &str = "org.freedesktop.ModemManager1.Modem.Messaging";
const SMS_IFACE: &str = "org.freedesktop.ModemManager1.Sms";

pub async fn list_sms(conn: &zbus::Connection, modem_path: &str) -> zbus::Result<Vec<SmsMessage>> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, MSG_IFACE).await?;

    let sms_paths: Vec<zbus::zvariant::OwnedObjectPath> = proxy
        .get_property("Messages")
        .await
        .unwrap_or_default();

    let mut messages = Vec::new();
    for (idx, sms_path) in sms_paths.iter().enumerate() {
        if let Ok(sms) = get_sms_details(conn, sms_path.as_str(), idx as u32).await {
            messages.push(sms);
        }
    }

    Ok(messages)
}

async fn get_sms_details(conn: &zbus::Connection, sms_path: &str, id: u32) -> zbus::Result<SmsMessage> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, sms_path, SMS_IFACE).await?;

    let number: String = proxy.get_property("Number").await.unwrap_or_default();
    let text: String = proxy.get_property("Text").await.unwrap_or_default();
    let timestamp: String = proxy.get_property("Timestamp").await.unwrap_or_default();
    let direction: u32 = proxy.get_property("Direction").await.unwrap_or(0);
    let state: u32 = proxy.get_property("State").await.unwrap_or(0);

    Ok(SmsMessage {
        id,
        number,
        text,
        timestamp,
        direction: match direction {
            0 => SmsDirection::Incoming,
            _ => SmsDirection::Outgoing,
        },
        state: SmsState::from(state),
    })
}

pub async fn send_sms(conn: &zbus::Connection, modem_path: &str, number: &str, text: &str) -> zbus::Result<()> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, MSG_IFACE).await?;

    let props: std::collections::HashMap<&str, zbus::zvariant::Value> = [
        ("number", zbus::zvariant::Value::new(number)),
        ("text", zbus::zvariant::Value::new(text)),
    ]
    .into_iter()
    .collect();

    proxy.call_method("Create", &(props)).await?;
    Ok(())
}

pub async fn delete_sms(conn: &zbus::Connection, modem_path: &str, sms_path: &str) -> zbus::Result<()> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, MSG_IFACE).await?;
    let path = zbus::zvariant::ObjectPath::try_from(sms_path)?;
    proxy.call_method("Delete", &(path)).await?;
    Ok(())
}
