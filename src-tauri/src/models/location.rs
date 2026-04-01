use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LocationInfo {
    pub latitude: f64,
    pub longitude: f64,
    pub altitude: Option<f64>,
    pub accuracy: Option<f64>,
    pub timestamp: Option<String>,
    pub source: LocationSource,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum LocationSource {
    Unknown,
    GpsRaw,
    GpsNmea,
    CellTower,
    Agps,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GpsStatus {
    pub enabled: bool,
    pub signal_available: bool,
    pub satellite_count: Option<u32>,
}
