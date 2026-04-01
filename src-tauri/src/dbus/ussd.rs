use zbus::Connection;
use crate::models::ussd::{UssdResult, UssdState};

const MM_SERVICE: &str = "org.freedesktop.ModemManager1";
const USSD_IFACE: &str = "org.freedesktop.ModemManager1.Modem.Ussd";

pub async fn send_ussd(conn: &Connection, modem_path: &str, code: &str) -> zbus::Result<UssdResult> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, USSD_IFACE).await?;

    let reply: String = proxy
        .call_method("Initiate", &(code))
        .await?
        .body()
        .deserialize()
        .unwrap_or_default();

    let state: u32 = proxy.get_property("State").await.unwrap_or(0);

    Ok(UssdResult {
        request: code.to_string(),
        reply,
        state: UssdState::from(state),
    })
}

pub async fn respond_ussd(conn: &Connection, modem_path: &str, response: &str) -> zbus::Result<UssdResult> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, USSD_IFACE).await?;

    let reply: String = proxy
        .call_method("Respond", &(response))
        .await?
        .body()
        .deserialize()
        .unwrap_or_default();

    let state: u32 = proxy.get_property("State").await.unwrap_or(0);

    Ok(UssdResult {
        request: response.to_string(),
        reply,
        state: UssdState::from(state),
    })
}

pub async fn cancel_ussd(conn: &Connection, modem_path: &str) -> zbus::Result<()> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, USSD_IFACE).await?;
    proxy.call_method("Cancel", &()).await?;
    Ok(())
}
