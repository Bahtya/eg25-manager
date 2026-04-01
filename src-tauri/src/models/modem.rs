use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ModemInfo {
    pub path: String,
    pub manufacturer: String,
    pub model: String,
    pub revision: String,
    pub device_identifier: String,
    pub equipment_identifier: String,
    pub power_state: PowerState,
    pub access_technologies: Vec<String>,
    pub signal_quality: u32,
    pub own_numbers: Vec<String>,
    pub sim_path: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum PowerState {
    Unknown,
    Off,
    Low,
    On,
}

impl From<u32> for PowerState {
    fn from(v: u32) -> Self {
        match v {
            0 => Self::Unknown,
            1 => Self::Off,
            2 => Self::Low,
            3 => Self::On,
            _ => Self::Unknown,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ModemListEntry {
    pub path: String,
    pub model: String,
}
