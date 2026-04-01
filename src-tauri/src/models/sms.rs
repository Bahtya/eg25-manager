use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SmsMessage {
    pub id: u32,
    pub number: String,
    pub text: String,
    pub timestamp: String,
    pub direction: SmsDirection,
    pub state: SmsState,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum SmsDirection {
    Incoming,
    Outgoing,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum SmsState {
    Unknown,
    Stored,
    Receiving,
    Received,
    Sending,
    Sent,
}

impl From<u32> for SmsState {
    fn from(v: u32) -> Self {
        match v {
            0 => Self::Unknown,
            1 => Self::Stored,
            2 => Self::Receiving,
            3 => Self::Received,
            4 => Self::Sending,
            5 => Self::Sent,
            _ => Self::Unknown,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SmsThread {
    pub number: String,
    pub contact_name: Option<String>,
    pub messages: Vec<SmsMessage>,
    pub last_message: String,
    pub last_timestamp: String,
    pub unread_count: u32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SendSmsRequest {
    pub number: String,
    pub text: String,
}
