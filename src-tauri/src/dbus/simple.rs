use crate::models::data::ConnectionInfo;

const MM_SERVICE: &str = "org.freedesktop.ModemManager1";
const SIMPLE_IFACE: &str = "org.freedesktop.ModemManager1.Modem.Simple";

pub async fn get_connection_status(conn: &zbus::Connection, modem_path: &str) -> zbus::Result<ConnectionInfo> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, SIMPLE_IFACE).await?;

    let status: std::collections::HashMap<String, zbus::zvariant::OwnedValue> = proxy
        .call_method("GetStatus", &())
        .await?
        .body()
        .deserialize()?;

    let connected = status
        .get("state")
        .and_then(|v| v.downcast_ref::<u32>().ok())
        .map(|v| v == 11)
        .unwrap_or(false);

    let interface = status
        .get("interface")
        .and_then(|v| v.downcast_ref::<String>().ok());

    let ip4_address = status
        .get("ip4-address")
        .and_then(|v| v.downcast_ref::<String>().ok());

    let ip4_gateway = status
        .get("ip4-gateway")
        .and_then(|v| v.downcast_ref::<String>().ok());

    let ip4_dns: Vec<String> = status
        .get("ip4-dns")
        .and_then(|v| {
            v.downcast_ref::<zbus::zvariant::Array>()
                .ok()
                .map(|arr| arr.iter().filter_map(|v| v.downcast_ref::<String>().ok()).collect())
        })
        .unwrap_or_default();

    let ip6_address = status
        .get("ip6-address")
        .and_then(|v| v.downcast_ref::<String>().ok());

    Ok(ConnectionInfo {
        connected,
        interface,
        ip4_address,
        ip4_gateway,
        ip4_dns,
        ip6_address,
    })
}

pub async fn connect(conn: &zbus::Connection, modem_path: &str, apn: Option<&str>) -> zbus::Result<()> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, SIMPLE_IFACE).await?;

    let mut props = std::collections::HashMap::<&str, zbus::zvariant::Value>::new();
    if let Some(apn) = apn {
        props.insert("apn", zbus::zvariant::Value::new(apn));
    }
    props.insert("ip-type", zbus::zvariant::Value::new("ipv4"));

    let _bearer_path: zbus::zvariant::OwnedObjectPath = proxy
        .call_method("Connect", &(props))
        .await?
        .body()
        .deserialize()?;

    Ok(())
}

pub async fn disconnect(conn: &zbus::Connection, modem_path: &str) -> zbus::Result<()> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, SIMPLE_IFACE).await?;
    proxy.call_method("Disconnect", &("/" as &str)).await?;
    Ok(())
}
