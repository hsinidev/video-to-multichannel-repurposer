use rusqlite::{Connection, Result};
use serde_json::Value;

pub fn get_viral_moments(conn: &Connection, project_id: &str) -> Result<Vec<Value>> {
    let mut stmt = conn.prepare(
        "SELECT id, start_timecode, end_timecode, duration_seconds, virality_score, hook_title, transcript_preview, rendered_video_path FROM viral_moments WHERE project_id = ?1 ORDER BY virality_score DESC"
    )?;

    let rows = stmt.query_map([project_id], |row| {
        let id: String = row.get(0)?;
        let start: String = row.get(1)?;
        let end: String = row.get(2)?;
        let duration: f64 = row.get(3)?;
        let score: f64 = row.get(4)?;
        let title: String = row.get(5)?;
        let preview: String = row.get(6)?;
        let path: String = row.get(7)?;

        Ok(serde_json::json!({
            "id": id,
            "start_timecode": start,
            "end_timecode": end,
            "duration_seconds": duration,
            "virality_score": score,
            "hook_title": title,
            "transcript_preview": preview,
            "rendered_video_path": path
        }))
    })?;

    let mut result = Vec::new();
    for r in rows {
        if let Ok(val) = r {
            result.push(val);
        }
    }
    Ok(result)
}
