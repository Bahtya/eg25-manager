use zbus::Connection;
use crate::models::modem::ModemListEntry;

const MM_SERVICE: &str = "org.freedesktop.ModemManager1";

pub struct DBusClient {
    conn: Connection,
}

impl DBusClient {
    pub async fn new() -> zbus::Result<Self> {
        let conn = Connection::system().await?;
        Ok(Self { conn })
    }

    pub fn connection(&self) -> &Connection {
        &self.conn
    }

    pub async fn enumerate_modems(&self) -> zbus::Result<Vec<ModemListEntry>> {
        // Use ObjectManager.GetManagedObjects to discover modem paths
        let proxy = zbus::Proxy::new(
            &self.conn,
            MM_SERVICE,
            "/org/freedesktop/ModemManager1",
            "org.freedesktop.DBus.ObjectManager",
        )
        .await?;

        let managed: std::collections::HashMap<
            zbus::zvariant::OwnedObjectPath,
            std::collections::HashMap<String, std::collections::HashMap<String, zbus::zvariant::OwnedValue>>,
        > = proxy
            .call_method("GetManagedObjects", &())
            .await?
            .body()
            .deserialize()?;

        let mut entries = Vec::new();
        for path in managed.keys() {
            let path_str = path.as_str();
            if path_str.contains("/Modem/") {
                let model_proxy = zbus::Proxy::new(
                    &self.conn,
                    MM_SERVICE,
                    path_str,
                    "org.freedesktop.ModemManager1.Modem",
                )
                .await?;
                let model: String = model_proxy
                    .get_property("Model")
                    .await
                    .unwrap_or_else(|_| "Unknown".into());
                entries.push(ModemListEntry {
                    path: path.to_string(),
                    model,
                });
            }
        }
        Ok(entries)
    }

    pub async fn get_first_modem_path(&self) -> zbus::Result<String> {
        let modems = self.enumerate_modems().await?;
        modems
            .first()
            .map(|m| m.path.clone())
            .ok_or_else(|| zbus::Error::Address("No modem found".into()))
    }
}
