use crate::models::network::{NetworkInfo, RegistrationState, AccessTechnology};

const MM_SERVICE: &str = "org.freedesktop.ModemManager1";
const MODEM_IFACE: &str = "org.freedesktop.ModemManager1.Modem";
const MODEM3GPP_IFACE: &str = "org.freedesktop.ModemManager1.Modem.Modem3gpp";

pub async fn get_network_info(conn: &zbus::Connection, modem_path: &str) -> zbus::Result<NetworkInfo> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, MODEM3GPP_IFACE).await?;

    let operator_name: String = proxy.get_property("OperatorName").await.unwrap_or_default();
    let operator_code: String = proxy.get_property("OperatorCode").await.unwrap_or_default();
    let reg_state: u32 = proxy.get_property("RegistrationState").await.unwrap_or(0);

    let modem_proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, MODEM_IFACE).await?;
    let access_techs: u32 = modem_proxy.get_property("AccessTechnologies").await.unwrap_or(0);
    let (signal_quality, _): (u32, bool) = modem_proxy.get_property("SignalQuality").await.unwrap_or((0, false));

    Ok(NetworkInfo {
        operator_name,
        operator_code,
        registration_state: RegistrationState::from(reg_state),
        access_technology: decode_primary_access_tech(access_techs),
        signal_quality,
    })
}

fn decode_primary_access_tech(bitmask: u32) -> AccessTechnology {
    if bitmask & (1 << 15) != 0 {
        AccessTechnology::Nr5g
    } else if bitmask & (1 << 14) != 0 {
        AccessTechnology::Lte
    } else if bitmask & (1 << 5) != 0 {
        AccessTechnology::Umts
    } else if bitmask & (1 << 1) != 0 {
        AccessTechnology::Gsm
    } else {
        AccessTechnology::Unknown
    }
}
