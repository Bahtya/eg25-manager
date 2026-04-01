use tauri::{AppHandle, Emitter};
use tokio::time::{self, Duration};

use crate::dbus::client::DBusClient;

/// Start background monitoring tasks
pub async fn start(app: AppHandle) {
    tokio::spawn(poll_modem_status(app));
}

async fn poll_modem_status(app: AppHandle) {
    let mut interval = time::interval(Duration::from_secs(5));

    loop {
        interval.tick().await;

        // Try to get modem info and emit updates
        match DBusClient::new().await {
            Ok(client) => match client.get_first_modem_path().await {
                Ok(modem_path) => {
                    eprintln!("[monitor] Found modem at: {}", modem_path);
                    let conn = client.connection();

                    match crate::dbus::modem::get_modem_info(conn, &modem_path).await {
                        Ok(info) => { let _ = app.emit("modem-added", &info); }
                        Err(e) => eprintln!("[monitor] get_modem_info error: {}", e),
                    }
                    match crate::dbus::signal::get_signal_info(conn, &modem_path).await {
                        Ok(signal) => { let _ = app.emit("signal-changed", &signal); }
                        Err(e) => eprintln!("[monitor] get_signal_info error: {}", e),
                    }
                    match crate::dbus::network::get_network_info(conn, &modem_path).await {
                        Ok(network) => { let _ = app.emit("network-changed", &network); }
                        Err(e) => eprintln!("[monitor] get_network_info error: {}", e),
                    }
                    match crate::dbus::simple::get_connection_status(conn, &modem_path).await {
                        Ok(status) => { let _ = app.emit("connection-changed", &status); }
                        Err(e) => eprintln!("[monitor] get_connection_status error: {}", e),
                    }
                    match crate::dbus::messaging::list_sms(conn, &modem_path).await {
                        Ok(messages) => { let _ = app.emit("sms-received", &messages); }
                        Err(e) => eprintln!("[monitor] list_sms error: {}", e),
                    }
                    match crate::dbus::location::get_location(conn, &modem_path).await {
                        Ok(location) => { let _ = app.emit("location-updated", &location); }
                        Err(e) => eprintln!("[monitor] get_location error: {}", e),
                    }
                    match crate::dbus::voice::list_calls(conn, &modem_path).await {
                        Ok(calls) => { let _ = app.emit("calls-update", &calls); }
                        Err(e) => eprintln!("[monitor] list_calls error: {}", e),
                    }
                }
                Err(e) => eprintln!("[monitor] get_first_modem_path error: {}", e),
            },
            Err(e) => eprintln!("[monitor] DBusClient::new error: {}", e),
        }
    }
}
