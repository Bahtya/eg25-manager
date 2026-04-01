use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct UssdResult {
    pub request: String,
    pub reply: String,
    pub state: UssdState,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum UssdState {
    Unknown,
    Active,
    UserResponse,
    ActionRequired,
    Terminated,
    LocalResponse,
}

impl From<u32> for UssdState {
    fn from(v: u32) -> Self {
        match v {
            0 => Self::Unknown,
            1 => Self::Active,
            2 => Self::UserResponse,
            3 => Self::ActionRequired,
            4 => Self::Terminated,
            5 => Self::LocalResponse,
            _ => Self::Unknown,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct UssdRequest {
    pub code: String,
}
