use crate::models::modem::{ModemInfo, PowerState};

const MM_SERVICE: &str = "org.freedesktop.ModemManager1";
const MODEM_IFACE: &str = "org.freedesktop.ModemManager1.Modem";

pub async fn get_modem_info(conn: &zbus::Connection, path: &str) -> zbus::Result<ModemInfo> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, path, MODEM_IFACE).await?;

    let manufacturer: String = proxy.get_property("Manufacturer").await.unwrap_or_default();
    let model: String = proxy.get_property("Model").await.unwrap_or_default();
    let revision: String = proxy.get_property("Revision").await.unwrap_or_default();
    let device_identifier: String = proxy.get_property("DeviceIdentifier").await.unwrap_or_default();
    let equipment_identifier: String = proxy.get_property("EquipmentIdentifier").await.unwrap_or_default();
    let power_state: u32 = proxy.get_property("PowerState").await.unwrap_or(0);
    let access_technologies: u32 = proxy.get_property("AccessTechnologies").await.unwrap_or(0);
    let signal_quality: (u32, bool) = proxy.get_property("SignalQuality").await.unwrap_or((0, false));
    let own_numbers: Vec<String> = proxy.get_property("OwnNumbers").await.unwrap_or_default();

    let sim_path: Option<zbus::zvariant::OwnedObjectPath> = proxy.get_property("Sim").await.ok();

    Ok(ModemInfo {
        path: path.to_string(),
        manufacturer,
        model,
        revision,
        device_identifier,
        equipment_identifier,
        power_state: PowerState::from(power_state),
        access_technologies: decode_access_technologies(access_technologies),
        signal_quality: signal_quality.0,
        own_numbers,
        sim_path: sim_path.map(|p| p.to_string()),
    })
}

pub async fn enable_modem(conn: &zbus::Connection, path: &str) -> zbus::Result<()> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, path, MODEM_IFACE).await?;
    proxy.call_method("Enable", &(true)).await?;
    Ok(())
}

pub async fn disable_modem(conn: &zbus::Connection, path: &str) -> zbus::Result<()> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, path, MODEM_IFACE).await?;
    proxy.call_method("Enable", &(false)).await?;
    Ok(())
}

pub async fn reset_modem(conn: &zbus::Connection, path: &str) -> zbus::Result<()> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, path, MODEM_IFACE).await?;
    proxy.call_method("Reset", &()).await?;
    Ok(())
}

fn decode_access_technologies(bitmask: u32) -> Vec<String> {
    let map = [
        (1 << 0, "pots"),
        (1 << 1, "gsm"),
        (1 << 2, "gsmcompact"),
        (1 << 3, "gprs"),
        (1 << 4, "edge"),
        (1 << 5, "umts"),
        (1 << 6, "hsdpa"),
        (1 << 7, "hsupa"),
        (1 << 8, "hspa"),
        (1 << 9, "hspaplus"),
        (1 << 14, "lte"),
        (1 << 15, "nr5g"),
    ];
    map.iter()
        .filter(|(bit, _)| bitmask & bit != 0)
        .map(|(_, name)| name.to_string())
        .collect()
}
