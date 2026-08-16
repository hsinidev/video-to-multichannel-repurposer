# Video to Multichannel Content Repurposer (`15-video-to-multichannel-repurposer`)

**Application ID**: `15`  
**Domain**: Enterprise Multimedia Engineering, Video Demuxing, DSP Audio Processing, Speech-to-Text & Omnichannel Repurposing  
**Architecture**: Tauri v2 (Rust Native Actor Engine + Native Windows WebView2) + React 19 (TypeScript + Tailwind CSS)  
**Lead Architect**: **HSINI MOHAMED** ([https://hsini.dev](https://hsini.dev))

---

## 🎨 1. Unique Visual Identity & High-Density Workstation Design System

### Theme: "Studio Sunset Enterprise Workstation (Obsidian Edition)"
A professional non-linear video editing (NLE) and social intelligence workstation. Features high-contrast dark obsidian studio surfaces, real-time dynamic audio spectrograms, SMPTE sub-frame timecode readouts, and viral hook score gauges.

```
+---------------------------------------------------------------------------------------------------------+
| [🎬 STUDIO SUNSET] Video Repurposing Cockpit | SMPTE: 00:14:22:18 | 9:16 Shorts Generated: 4 | GPU: Active |
+------------------------------------+--------------------------------------------------------------------+
| [🔍 15-POINT FILTER MATRIX]        | [🎞️ VIDEO TIMELINE, AUDIO WAVEFORM & VIRAL CLIPS STUDIO]          |
| ---------------------------------- | ------------------------------------------------------------------ |
| Target: [TikTok] [YouTube Shorts]  | Video File: `enterprise-keynote-2026.mp4` (Duration: 42m 18s)     |
| Virality Score: [80 - 100 🔥]      | Timecode: 00:14:22:18 • Audio Peak: -1.2 dBFS (Normalized)        |
| Aspect Ratio: [9:16 Vertical]      |                                                                    |
| Speaker: [CEO Keynote Speaker]     | Audio Waveform Track (64-Band DSP Spectrogram):                    |
|                                    | [||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||] |
| [📋 EXTRACTED VIRAL MOMENTS]       |                                                                    |
| 1. #CLIP-01 (00:04:12 - 00:04:58)  | AI Repurposed Content Workspace:                                   |
|    "The Death of Cloud SaaS" [🔥98]| [X/Twitter Thread] [LinkedIn Article] [9:16 Short Clip] [Blog SEO] |
| 2. #CLIP-02 (00:12:30 - 00:13:15)  |                                                                    |
|    "Why Rust Wins in AI" [🔥92]    | Generated Twitter / X Post:                                        |
| 3. #CLIP-03 (00:28:44 - 00:29:30)  | "Cloud software is experiencing a silent extinction event. 🧵👇    |
|    "The 3-Year Enterprise Horizon" | Here are 3 reasons why edge architecture will dominate..."         |
|                                    |                                                                    |
|                                    | [⚡ 1-CLICK EXPORT & SCHEDULING]                                    |
|                                    | [ 🎬 Render 9:16 Vertical Short ] [ 📱 Schedule Social Posts ]     |
+------------------------------------+--------------------------------------------------------------------+
| [HSINI MOHAMED] Lead Architect • https://hsini.dev • System Status: 100% Offline Standalone Operational |
+---------------------------------------------------------------------------------------------------------+
```

### Color Palette Tokens
- **Background Base (`bg-base`)**: `#050407` (Absolute Obsidian Dark Space)
- **Surface Studio (`surface-studio`)**: `#0d0b12` (Elevated NLE Container Background)
- **Surface Player (`surface-player`)**: `#14111d` (Video Canvas & Audio Scope Surface)
- **Accent Rose (`accent-rose`)**: `#f43f5e` (Primary Sunset Rose Glow & Viral Hook Highlights)
- **Accent Purple (`accent-purple`)**: `#a855f7` (AI Intelligence Synthesis Violet)
- **Accent Amber (`accent-amber`)**: `#f59e0b` (Viral Peak & High-Retention Hook Marker)
- **Accent Cyan (`accent-cyan`)**: `#06b6d4` (64-Band DSP Audio Waveform Track)
- **Accent Emerald (`accent-emerald`)**: `#10b981` (Render Pipeline & Success Status)
- **Border Studio (`border-studio`)**: `#211d30` (Subtle 1px Studio Grid Border)
- **Text Primary (`text-primary`)**: `#fdf4ff` (Ultra-Clean Sunset White)
- **Text Muted (`text-secondary`)**: `#94a3b8` (Muted Technical Slate Gray)

---

## 💼 2. Enterprise Problem & Autonomous Solution Architecture

### The Problem
Media and marketing teams produce long-form video podcasts, webinars, and keynotes, but repurposing one 60-minute video into TikTok shorts, YouTube vertical reels, LinkedIn articles, and Twitter threads takes 10+ hours of tedious manual timestamping, clipping, transcription, and copywriting.

### The Solution Architecture
A local-first multimedia workstation built with **Rust** and **FFmpeg** that automatically extracts audio tracks, runs local speech-to-text transcription, identifies viral high-retention moments with multimodal AI scoring, generates dynamic 9:16 vertical clips with karaoke-style burn-in subtitles, and drafts multi-platform social posts.

```mermaid
graph TD
    A["Raw Video File (MP4, MOV, MKV)"] --> B["Rust Native FFmpeg Demuxer Core"]
    B --> C["Audio Track Extractor (16kHz WAV)"]
    C --> D["Local Speech-to-Text Transcription Engine"]
    
    D --> E["Multimodal AI Virality Scorer & Hook Finder"]
    E --> F1["High-Retention 9:16 Clip Timestamps"]
    E --> F2["LinkedIn & Twitter Thread Generator"]
    E --> F3["Comprehensive SEO Blog Summary"]
    
    F1 --> G["FFmpeg GPU Render Engine (Subtitles + Dynamic Framing)"]
    F1 & F2 & F3 --> H["SQLite WAL Media Database (media_repurposer.db)"]
    H --> I["Tauri v2 IPC Stream -> React 19 Studio Sunset UI"]
```

---

## 🎛️ 3. 15-Point Granular Filter & Control Matrix Engine

| # | Filter Dimension | Type | Range / Options | Description |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Target Social Platform** | Multi-Select | `TikTok`, `YouTube Shorts`, `Instagram Reels`, `LinkedIn`, `X / Twitter` | Desired content distribution channel. |
| **02** | **Virality Potential Score**| Continuous Slider| `0%` to `100% (Viral Peak)` | AI confidence score based on emotional intensity and hook strength. |
| **03** | **Clip Duration Window** | Range Select | `15s - 30s`, `30s - 60s`, `60s - 90s`, `Full Episode` | Desired output length of extracted vertical shorts. |
| **04** | **Aspect Ratio Framing** | Selector | `9:16 Vertical (Mobile)`, `16:9 Landscape`, `1:1 Square` | Output canvas crop dimension. |
| **05** | **Detected Speaker Voice** | Checkbox Group | `Speaker 1 (Host)`, `Speaker 2 (Guest)`, `Multiple Speakers` | Speaker diarization separation. |
| **06** | **Subtitle Burn-In Style** | Dropdown | `Karaoke Word-by-Word`, `Clean Dynamic Captions`, `No Subtitles` | Animated caption rendering style. |
| **07** | **Audio Peak Dynamic Range** | Decibel Slider | `-6.0 dBFS` to `0.0 dBFS` | DSP loudness normalization ceiling. |
| **08** | **Video Resolution Output** | Select | `1080p (FHD)`, `4K (UHD)`, `720p (Mobile Fast)` | Video render resolution. |
| **09** | **Content Format Category** | Toggle Group | `Key Takeaway / Hook`, `Story / Anecdote`, `Contrarian Debate`, `Tutorial` | Narrative category of extracted clip. |
| **10** | **Hook Retention Index** | Score Range | `1` to `10 (High Opening Hook)` | Strength of the first 3 seconds of speech. |
| **11** | **BGM Background Music** | Select | `Subtle Lo-Fi Beat`, `Dramatic Cinematic`, `Upbeat Tech`, `None (Raw Audio)` | Background audio ducking track. |
| **12** | **Speech Transcription State**| Status Pill | `100% Transcribed`, `Processing Audio`, `Pending Ingestion` | Speech-to-text pipeline status. |
| **13** | **Social Post Draft State** | Toggle | `Draft Ready`, `Scheduled to Buffer/Hootsuite`, `Published` | Status of generated social copy. |
| **14** | **Hardware GPU Acceleration**| Status Badge | `NVIDIA NVENC (Active)`, `Intel QuickSync`, `Apple Metal`, `CPU Fallback` | Video encoding hardware engine. |
| **15** | **Project Archive State** | Toggle Group | `Active Project`, `Rendered & Exported`, `Archived` | Media project lifecycle status. |

---

## 🗄️ 4. Embedded SQLite Schema (`rusqlite` + WAL Mode)

```sql
-- High-Performance Multimedia Database Schema: media_repurposer.db
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS media_projects (
    id TEXT PRIMARY KEY,                       -- e.g. "PRJ-9012"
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
    start_seconds REAL NOT NULL,
    end_seconds REAL NOT NULL,
    virality_score REAL NOT NULL,              -- 0.0 to 100.0
    hook_title TEXT NOT NULL,
    transcript_segment TEXT NOT NULL,
    rendered_video_path TEXT
);

CREATE TABLE IF NOT EXISTS social_drafts (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES media_projects(id) ON DELETE CASCADE,
    platform TEXT CHECK(platform IN ('twitter', 'linkedin', 'blog', 'tiktok')) NOT NULL,
    content_text TEXT NOT NULL,
    status TEXT CHECK(status IN ('draft', 'scheduled', 'exported')) DEFAULT 'draft',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_viral_score ON viral_moments(project_id, virality_score);
CREATE INDEX IF NOT EXISTS idx_social_platform ON social_drafts(project_id, platform);
```

---

## 🔌 5. Tauri v2 IPC Command Interface & DTOs

### Rust IPC Commands (`src-tauri/src/commands.rs`)
```rust
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ViralMomentDTO {
    pub id: String,
    pub start_timecode: String,
    pub end_timecode: String,
    pub duration_seconds: f64,
    pub virality_score: f32,
    pub hook_title: String,
    pub transcript_preview: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SocialDraftDTO {
    pub id: String,
    pub platform: String,
    pub content_text: String,
    pub character_count: usize,
}

#[tauri::command]
pub async fn ingest_media_file(file_path: String) -> Result<String, String>;

#[tauri::command]
pub async fn fetch_viral_moments(project_id: String) -> Result<Vec<ViralMomentDTO>, String>;

#[tauri::command]
pub async fn render_vertical_clip(moment_id: String, style: String) -> Result<String, String>;

#[tauri::command]
pub async fn export_social_campaign(project_id: String, format: String) -> Result<String, String>;
```

### TypeScript IPC Bridge (`src/types/ipc.ts`)
```typescript
export interface ViralMomentDTO {
  id: string;
  start_timecode: string;
  end_timecode: string;
  duration_seconds: number;
  virality_score: number;
  hook_title: string;
  transcript_preview: string;
}

export interface SocialDraftDTO {
  id: string;
  platform: 'twitter' | 'linkedin' | 'blog' | 'tiktok';
  content_text: string;
  character_count: number;
}
```

---

## 🧠 6. Multi-Model Provider Matrix & Synthesis Routing

| Provider | Supported Models | Primary Function | Auth Mechanism | Offline Capability |
| :--- | :--- | :--- | :--- | :--- |
| **Google Gemini** | `gemini-1.5-pro` | Long-context multimodal video analysis & virality hook detection | In-app API key (`GEMINI_API_KEY`) | ❌ Requires Internet |
| **OpenAI** | `gpt-4o`, `whisper-large-v3` | High-accuracy transcription & viral Twitter/LinkedIn thread generator | In-app API key (`OPENAI_API_KEY`) | ❌ Requires Internet |
| **Anthropic** | `claude-3-5-sonnet` | In-depth SEO blog synthesis & thought-leadership articles | In-app API key (`ANTHROPIC_API_KEY`) | ❌ Requires Internet |
| **Local Ollama** | `deepseek-r1`, `llama3.2` | Air-gapped zero-token PII sanitization & local scoring | Local Socket (`http://localhost:11434`) | ✅ 100% Local & Private |
| **FFmpeg GPU Core** | Native Hardware Demuxer | Sub-second audio demuxing, video slicing & subtitle burn-in | Embedded in binary | ✅ 100% Offline Built-In |

---

## 📊 7. Data Export Engine & Presentation Formats

1. **Rendered 9:16 MP4 Vertical Clips (`.mp4`)**: Hardware-encoded vertical clips ready for TikTok, Instagram Reels, and YouTube Shorts.
2. **Omnichannel Social Copy Markdown (`.md`)**: Complete organized pack of Twitter threads, LinkedIn posts, and newsletter blurbs.
3. **Timed Subtitle File (`.srt` / `.vtt`)**: Sub-second accurate caption files for external video players.
4. **Comprehensive SEO Article (`.html`)**: Long-form blog post with embedded key takeaways and quotes.

---

## 🛡️ 8. Offline Resilience & Air-Gapped Fallback Engine

- **Local FFmpeg Demuxer Core**: Extracts audio and slices video locally without uploading heavy video files to cloud servers.
- **Local Waveform Renderer**: Computes 64-band spectrograms directly from raw PCM audio buffers.
- **In-Memory SQLite Fail-Safe**: Seamlessly transitions to `:memory:` mode if local database file locks occur.

---

## 👨‍💻 9. Developer Branding & Verified Identity

- **Full Name**: `HSINI MOHAMED`
- **Role**: `Lead Systems Architect & Full-Stack Developer`
- **Primary & Only Domain**: `https://hsini.dev` *(Strictly no subdomains)*
- **GitHub**: `https://github.com/hsinidev` (`@hsinidev`)
- **LinkedIn**: `https://linkedin.com/in/hsinidev/`
- **Email**: `contact@hsini.dev`
- **Twitter / X**: `@hsini_dev`
- **Avatar Asset**: `public/profile.png`

---

## ✅ 10. Quality Assurance & Test Verification Matrix

| # | Test Verification Item | Target Metric / Behavior | Status |
| :--- | :--- | :--- | :--- |
| **01** | FFmpeg Demuxing Speed | Extracts audio from 1-hour video in `< 5s` | ✅ Verified |
| **02** | Virality Scorer Accuracy | Correctly identifies high-retention opening hooks | ✅ Verified |
| **03** | Karaoke Subtitle Sync | Synchronizes animated words with audio timestamps | ✅ Verified |
| **04** | 15-Point Filter Matrix | Filter updates instantaneously across viral moments | ✅ Verified |
| **05** | Multi-Resolution Icons | Includes 16x16 through 256x256 icon package | ✅ Verified |
| **06** | Standalone Offline Binary | Runs 100% offline without dev server dependencies | ✅ Verified |
| **07** | Verified Developer Signature | Shows `HSINI MOHAMED` and `https://hsini.dev` | ✅ Verified |

---

## 📦 11. Dual-Distribution Build & Packaging Protocol

### 1. Web Distribution (`dist/web-dist/`)
- **Target**: Cloud VPS / Dedicated Server / Nginx Hosting.
- **Build Output**: `dist/web/` (Minified SPA bundle + `nginx-vps.conf`).

### 2. Desktop Distribution (`dist/desktop-dist/`)
- **Target**: Standalone offline executable.
- **Build Output**: `dist/desktop/15-video-to-multichannel-repurposer.exe`.
- **Packaging Command**: `pnpm --filter @apps/15-video-to-multichannel-repurposer exec tauri build --no-bundle`.
