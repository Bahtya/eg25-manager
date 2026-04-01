use crate::models::network::SignalInfo;

const MM_SERVICE: &str = "org.freedesktop.ModemManager1";
const SIGNAL_IFACE: &str = "org.freedesktop.ModemManager1.Modem.Signal";
const MODEM_IFACE: &str = "org.freedesktop.ModemManager1.Modem";

pub async fn get_signal_info(conn: &zbus::Connection, modem_path: &str) -> zbus::Result<SignalInfo> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, SIGNAL_IFACE).await?;

    let lte_props: std::collections::HashMap<String, zbus::zvariant::OwnedValue> = proxy
        .get_property("Lte")
        .await
        .unwrap_or_default();

    let lte_rsrp = lte_props.get("rsrp").and_then(|v| v.downcast_ref::<f64>().ok());
    let lte_rsrq = lte_props.get("rsrq").and_then(|v| v.downcast_ref::<f64>().ok());
    let lte_snr = lte_props.get("snr").and_then(|v| v.downcast_ref::<f64>().ok());

    let modem_proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, MODEM_IFACE).await?;
    let (signal_quality, _): (u32, bool) = modem_proxy.get_property("SignalQuality").await.unwrap_or((0, false));

    Ok(SignalInfo {
        signal_strength: lte_rsrp.unwrap_or(0.0),
        signal_quality,
        lte_rsrp,
        lte_rsrq,
        lte_snr,
    })
}

pub async fn setup_signal_polling(conn: &zbus::Connection, modem_path: &str, rate: u32) -> zbus::Result<()> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, SIGNAL_IFACE).await?;
    proxy.call_method("Setup", &(rate)).await?;
    Ok(())
}
