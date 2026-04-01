pub mod dbus;
pub mod commands;
pub mod models;
pub mod monitor;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .setup(|app| {
            // Spawn background monitor tasks
            let handle = app.handle().clone();
            tauri::async_runtime::spawn(async move {
                monitor::start(handle).await;
            });
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::modem::get_modem_info,
            commands::sms::list_sms,
            commands::sms::send_sms,
            commands::sms::delete_sms,
            commands::call::create_call,
            commands::call::hangup_call,
            commands::call::accept_call,
            commands::call::list_calls,
            commands::call::delete_call,
            commands::location::get_location,
            commands::location::enable_gps,
            commands::location::disable_gps,
            commands::data::get_connection_status,
            commands::data::connect,
            commands::data::disconnect,
            commands::ussd::send_ussd,
            commands::network::get_signal_info,
            commands::network::get_network_info,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
