use crate::models::voice::{VoiceCall, CallDirection, CallState};

const MM_SERVICE: &str = "org.freedesktop.ModemManager1";
const VOICE_IFACE: &str = "org.freedesktop.ModemManager1.Modem.Voice";
const CALL_IFACE: &str = "org.freedesktop.ModemManager1.Call";

pub async fn list_calls(conn: &zbus::Connection, modem_path: &str) -> zbus::Result<Vec<VoiceCall>> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, VOICE_IFACE).await?;

    let call_paths: Vec<zbus::zvariant::OwnedObjectPath> = proxy
        .get_property("Calls")
        .await
        .unwrap_or_default();

    let mut calls = Vec::new();
    for call_path in &call_paths {
        if let Ok(call) = get_call_details(conn, call_path.as_str()).await {
            calls.push(call);
        }
    }

    Ok(calls)
}

async fn get_call_details(conn: &zbus::Connection, call_path: &str) -> zbus::Result<VoiceCall> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, call_path, CALL_IFACE).await?;

    let number: String = proxy.get_property("Number").await.unwrap_or_default();
    let direction: u32 = proxy.get_property("Direction").await.unwrap_or(0);
    let state: u32 = proxy.get_property("State").await.unwrap_or(0);

    Ok(VoiceCall {
        path: call_path.to_string(),
        number,
        direction: CallDirection::from(direction),
        state: CallState::from(state),
        duration: None,
        timestamp: chrono::Utc::now().to_rfc3339(),
    })
}

pub async fn create_call(conn: &zbus::Connection, modem_path: &str, number: &str) -> zbus::Result<String> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, VOICE_IFACE).await?;

    let props: std::collections::HashMap<&str, zbus::zvariant::Value> = [(
        "number",
        zbus::zvariant::Value::new(number),
    )]
    .into_iter()
    .collect();

    let call_path: zbus::zvariant::OwnedObjectPath = proxy
        .call_method("CreateCall", &(props))
        .await?
        .body()
        .deserialize()?;

    let call_proxy = zbus::Proxy::new(conn, MM_SERVICE, call_path.as_str(), CALL_IFACE).await?;
    call_proxy.call_method("Start", &()).await?;

    Ok(call_path.to_string())
}

pub async fn accept_call(conn: &zbus::Connection, call_path: &str) -> zbus::Result<()> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, call_path, CALL_IFACE).await?;
    proxy.call_method("Accept", &()).await?;
    Ok(())
}

pub async fn hangup_call(conn: &zbus::Connection, call_path: &str) -> zbus::Result<()> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, call_path, CALL_IFACE).await?;
    proxy.call_method("Hangup", &()).await?;
    Ok(())
}

pub async fn delete_call(conn: &zbus::Connection, modem_path: &str, call_path: &str) -> zbus::Result<()> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, VOICE_IFACE).await?;
    let path = zbus::zvariant::ObjectPath::try_from(call_path)?;
    proxy.call_method("DeleteCall", &(path)).await?;
    Ok(())
}
