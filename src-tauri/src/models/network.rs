use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NetworkInfo {
    pub operator_name: String,
    pub operator_code: String,
    pub registration_state: RegistrationState,
    pub access_technology: AccessTechnology,
    pub signal_quality: u32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum RegistrationState {
    Unknown,
    NotRegistered,
    Home,
    Searching,
    Denied,
    Roaming,
}

impl From<u32> for RegistrationState {
    fn from(v: u32) -> Self {
        match v {
            0 => Self::Unknown,
            1 => Self::NotRegistered,
            2 => Self::Home,
            3 => Self::Searching,
            4 => Self::Denied,
            5 => Self::Roaming,
            _ => Self::Unknown,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum AccessTechnology {
    Unknown,
    Gsm,
    GsmCompact,
    Umts,
    Lte,
    Nr5g,
}

impl From<u32> for AccessTechnology {
    fn from(v: u32) -> Self {
        match v {
            0 => Self::Unknown,
            1 => Self::Gsm,
            2 => Self::GsmCompact,
            3 => Self::Umts,
            4 => Self::Lte,
            5 => Self::Nr5g,
            _ => Self::Unknown,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SignalInfo {
    pub signal_strength: f64,
    pub signal_quality: u32,
    pub lte_rsrp: Option<f64>,
    pub lte_rsrq: Option<f64>,
    pub lte_snr: Option<f64>,
}
