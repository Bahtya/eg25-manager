use crate::models::location::{LocationInfo, LocationSource, GpsStatus};

const MM_SERVICE: &str = "org.freedesktop.ModemManager1";
const LOC_IFACE: &str = "org.freedesktop.ModemManager1.Modem.Location";

pub async fn get_location(conn: &zbus::Connection, modem_path: &str) -> zbus::Result<LocationInfo> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, LOC_IFACE).await?;

    let location: std::collections::HashMap<u32, zbus::zvariant::OwnedValue> = proxy
        .call_method("GetLocation", &())
        .await?
        .body()
        .deserialize()?;

    let (lat, lon, alt) = if let Some(nmea_val) = location.get(&4) {
        parse_nmea_position(nmea_val)
    } else {
        (0.0, 0.0, None)
    };

    let source = if location.contains_key(&4) {
        LocationSource::GpsNmea
    } else if location.contains_key(&2) {
        LocationSource::CellTower
    } else {
        LocationSource::Unknown
    };

    Ok(LocationInfo {
        latitude: lat,
        longitude: lon,
        altitude: alt,
        accuracy: None,
        timestamp: None,
        source,
    })
}

fn parse_nmea_position(val: &zbus::zvariant::OwnedValue) -> (f64, f64, Option<f64>) {
    if let Ok(s) = val.downcast_ref::<String>() {
        if let Some(pos) = parse_gga(&s) {
            return pos;
        }
    }
    (0.0, 0.0, None)
}

fn parse_gga(nmea: &str) -> Option<(f64, f64, Option<f64>)> {
    for sentence in nmea.split('\n') {
        let fields: Vec<&str> = sentence.split(',').collect();
        if fields.len() > 9 && fields[0].ends_with("GGA") {
            let lat = parse_nmea_coord(fields[2], fields[3])?;
            let lon = parse_nmea_coord(fields[4], fields[5])?;
            let alt = fields[9].parse().ok();
            return Some((lat, lon, alt));
        }
    }
    None
}

fn parse_nmea_coord(value: &str, dir: &str) -> Option<f64> {
    if value.is_empty() {
        return None;
    }
    let dot = value.find('.')?;
    let degrees: f64 = value.get(..dot.saturating_sub(2))?.parse().ok()?;
    let minutes: f64 = value.get(dot.saturating_sub(2)..)?.parse().ok()?;
    let mut coord = degrees + minutes / 60.0;
    if dir == "S" || dir == "W" {
        coord = -coord;
    }
    Some(coord)
}

pub async fn enable_gps(conn: &zbus::Connection, modem_path: &str) -> zbus::Result<()> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, LOC_IFACE).await?;
    proxy.call_method("Setup", &(0x8u32 | 0x2u32, false)).await?;
    Ok(())
}

pub async fn disable_gps(conn: &zbus::Connection, modem_path: &str) -> zbus::Result<()> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, LOC_IFACE).await?;
    proxy.call_method("Setup", &(0u32, false)).await?;
    Ok(())
}

pub async fn get_gps_status(conn: &zbus::Connection, modem_path: &str) -> zbus::Result<GpsStatus> {
    let proxy = zbus::Proxy::new(conn, MM_SERVICE, modem_path, LOC_IFACE).await?;
    let caps: u32 = proxy.get_property("Capabilities").await.unwrap_or(0);
    let enabled: u32 = proxy.get_property("Enabled").await.unwrap_or(0);

    Ok(GpsStatus {
        enabled: (enabled & 0x8) != 0,
        signal_available: (caps & 0x8) != 0,
        satellite_count: None,
    })
}
