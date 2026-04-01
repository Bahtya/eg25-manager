use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ConnectionInfo {
    pub connected: bool,
    pub interface: Option<String>,
    pub ip4_address: Option<String>,
    pub ip4_gateway: Option<String>,
    pub ip4_dns: Vec<String>,
    pub ip6_address: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DataUsage {
    pub bytes_sent: u64,
    pub bytes_received: u64,
    pub duration_secs: u64,
}
