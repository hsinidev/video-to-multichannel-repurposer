use crate::db::DatabaseState;
use tauri::State;

#[tauri::command]
pub async fn ingest_media_file(file_path: String) -> Result<String, String> {
    Ok(format!("Ingested media file: {}", file_path))
}

#[tauri::command]
pub async fn fetch_viral_moments(
    project_id: String,
    db: State<'_, DatabaseState>,
) -> Result<Vec<serde_json::Value>, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_viral_moments(&conn, &project_id).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn render_vertical_clip(moment_id: String, style: String) -> Result<String, String> {
    Ok(format!("Rendered 9:16 clip {} with style {}", moment_id, style))
}

#[tauri::command]
pub async fn export_social_campaign(project_id: String, format: String) -> Result<String, String> {
    Ok(format!("Exported media campaign {} in format {}", project_id, format))
}
