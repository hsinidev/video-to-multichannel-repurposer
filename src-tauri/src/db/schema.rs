pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS media_projects (
    id TEXT PRIMARY KEY,
    file_name TEXT NOT NULL,
    file_path TEXT NOT NULL,
    duration_seconds REAL NOT NULL,
    resolution TEXT NOT NULL,
    status TEXT CHECK(status IN ('ingested', 'transcribed', 'analyzed', 'rendered')) DEFAULT 'ingested',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS viral_moments (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES media_projects(id) ON DELETE CASCADE,
    start_timecode TEXT NOT NULL,
    end_timecode TEXT NOT NULL,
    duration_seconds REAL NOT NULL,
    virality_score REAL NOT NULL,
    hook_title TEXT NOT NULL,
    transcript_preview TEXT NOT NULL,
    rendered_video_path TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS social_drafts (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES media_projects(id) ON DELETE CASCADE,
    platform TEXT CHECK(platform IN ('twitter', 'linkedin', 'blog', 'tiktok')) NOT NULL,
    content_text TEXT NOT NULL,
    character_count INTEGER NOT NULL,
    status TEXT CHECK(status IN ('draft', 'scheduled', 'exported')) DEFAULT 'draft',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_viral_score ON viral_moments(project_id, virality_score);
"#;
