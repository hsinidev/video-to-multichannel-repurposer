use rusqlite::{params, Connection, Result};

pub fn seed_initial_media(conn: &Connection) -> Result<()> {
    let count: i64 = conn.query_row("SELECT COUNT(*) FROM media_projects", [], |row| row.get(0))?;
    if count == 0 {
        conn.execute(
            "INSERT INTO media_projects (id, file_name, file_path, duration_seconds, resolution, status) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
            params![
                "PRJ-9012",
                "enterprise-systems-keynote-2026.mp4",
                "C:/Users/hsini/Videos/keynote-2026.mp4",
                2538.0,
                "1920x1080",
                "analyzed"
            ],
        )?;

        conn.execute(
            "INSERT INTO viral_moments (id, project_id, start_timecode, end_timecode, duration_seconds, virality_score, hook_title, transcript_preview, rendered_video_path) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)",
            params![
                "CLIP-01",
                "PRJ-9012",
                "00:04:12:00",
                "00:04:58:15",
                46.5,
                98.4,
                "The Silent Extinction of Legacy Cloud SaaS",
                "Cloud software is experiencing a silent extinction event. When we built the initial web architectures in 2012, memory was scarce and networking was expensive. Today, edge runtime and offline-first binaries change the economics completely.",
                "dist/renders/clip_01_9x16.mp4"
            ],
        )?;

        conn.execute(
            "INSERT INTO viral_moments (id, project_id, start_timecode, end_timecode, duration_seconds, virality_score, hook_title, transcript_preview, rendered_video_path) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)",
            params![
                "CLIP-02",
                "PRJ-9012",
                "00:12:30:10",
                "00:13:15:00",
                44.7,
                92.1,
                "Why Rust SIMD Destroys Node.js in Enterprise AI",
                "If your database synchronization takes 400 milliseconds, your user interface will stutter. By compiling SIMD byte-level field diffing in Rust, our latency dropped from 400ms down to 0.38 milliseconds.",
                "dist/renders/clip_02_9x16.mp4"
            ],
        )?;

        conn.execute(
            "INSERT INTO viral_moments (id, project_id, start_timecode, end_timecode, duration_seconds, virality_score, hook_title, transcript_preview, rendered_video_path) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)",
            params![
                "CLIP-03",
                "PRJ-9012",
                "00:28:44:00",
                "00:29:30:20",
                46.3,
                86.8,
                "The 3-Year Enterprise Horizon for Autonomous Agents",
                "In three years, no Fortune 500 company will run disconnected chatbots. The real enterprise value lies in deterministic Human-in-the-Loop approval gates and air-gapped stateful workflows.",
                "dist/renders/clip_03_9x16.mp4"
            ],
        )?;
    }

    Ok(())
}
