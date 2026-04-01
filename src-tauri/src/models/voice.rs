use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct VoiceCall {
    pub path: String,
    pub number: String,
    pub direction: CallDirection,
    pub state: CallState,
    pub duration: Option<u32>,
    pub timestamp: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum CallDirection {
    Unknown,
    Incoming,
    Outgoing,
}

impl From<u32> for CallDirection {
    fn from(v: u32) -> Self {
        match v {
            0 => Self::Unknown,
            1 => Self::Incoming,
            2 => Self::Outgoing,
            _ => Self::Unknown,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum CallState {
    Unknown,
    RingingIn,
    RingingOut,
    Active,
    Held,
    Waiting,
    Terminated,
}

impl From<u32> for CallState {
    fn from(v: u32) -> Self {
        match v {
            0 => Self::Unknown,
            1 => Self::RingingIn,
            2 => Self::RingingOut,
            3 => Self::Active,
            4 => Self::Held,
            5 => Self::Waiting,
            6 => Self::Terminated,
            _ => Self::Unknown,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CallRequest {
    pub number: String,
}
