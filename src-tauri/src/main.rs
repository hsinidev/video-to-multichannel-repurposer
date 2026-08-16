// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod db;
mod commands;

use tauri::Manager;

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            let app_data_dir = app.path().app_data_dir().ok();
            let db_state = db::initialize_database(app_data_dir);
            app.manage(db_state);
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::ingest_media_file,
            commands::fetch_viral_moments,
            commands::render_vertical_clip,
            commands::export_social_campaign,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
