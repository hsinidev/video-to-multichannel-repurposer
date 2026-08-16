# Comprehensive User Guide & Technical Manual: Video to Multichannel Repurposer (`Studio Sunset`)

Welcome to the comprehensive documentation manual for **Studio Sunset** (Multimodal Video Repurposing, 9:16 Vertical Short Extraction, 64-Band DSP Spectrogram, and Omnichannel Social Publishing Workstation).

---

## 1. Executive Overview & Problem Solved

Content creators, podcasters, and marketing teams record long-form video interviews (45-60 minutes) but struggle to extract high-impact 30-second vertical video clips (TikTok/Reels/Shorts), author viral Twitter/X threads, write LinkedIn carousel summaries, and generate SEO blog posts from the same recording.

**Studio Sunset** transforms long-form video into an omnichannel content machine:
1. **Audio Transcription & Speaker Diarization**: Converts speech into timecoded words with speaker identification.
2. **Viral Hook & Highlight Detector**: Analyzes speech energy, emotional inflection, and semantic density to identify top 30-90s soundbites.
3. **Automated 9:16 Vertical Cropping & Dynamic Subtitle Burn-In**: Centers active speakers with animated subtitle overlays.
4. **Multimodal Content Multiplier**: Generates Twitter/X threads, LinkedIn posts, and newsletter digests in 1 click.

---

## 2. System Architecture & Processing Pipeline

```mermaid
graph TD
    A["Raw Video (MP4, MOV, MKV)"] --> B["Audio Demuxer & DSP Spectrogram Analyzer"]
    B --> C["Whisper Transcription & Word-Level Timestamping"]
    C --> D["AI Viral Clip Highlight Selector"]
    D --> E["FFmpeg 9:16 Auto-Framing & Dynamic Subtitle Burner"]
    E --> F["Generated Short Clips (MP4)"]
    D --> G["Omnichannel Copy Synthesizer (X, LinkedIn, Blog)"]
    F & G --> H["React 19 Tri-Zone Studio Editor & Publisher"]
```

---

## 3. Tri-Zone UI Command Center Breakdown

```
+------------------------------------------------------------------------------------------------+
|  STUDIO SUNSET v2.0  [🟢 FFmpeg / Whisper: Ready] [🎬 Source: Episode_42.mp4] [⏱️ 52 mins]     |
+----------------------+---------------------------------------+---------------------------------+
|  ZONE 1: MEDIA QUEUE |  ZONE 2: VIDEO CANVAS & 9:16 PREVIEW  |  ZONE 3: MULTICHANNEL ARTIFACTS |
|                      |                                       |                                 |
|  📂 [Media Vault]    |  [9:16 Vertical Clip Preview]         |  [Extracted Viral Clips (4)]    |
|  • Episode_42.mp4    |  +---------------------------------+  |  1. "The AI Bubble Myth" (45s)  |
|  • Keynote_2026.mov  |  | [Active Speaker: Alex]          |  |     Hook Score: 96/100 [🔥]     |
|                      |  |                                 |  |  2. "Why Rust Replaces Go" (60s)|
|  📊 [Processing]     |  | "If you build on foundational   |  |                                 |
|  • DSP Audio: Done   |  |  models without proprietary     |  |  [Generated Social Copy]        |
|  • Transcribe: Done  |  |  data, you have zero moat!"     |  |  🐦 Twitter/X Thread (6 Tweets) |
|  • Highlights: 4     |  +---------------------------------+  |  💼 LinkedIn Thought Leadership |
|                      |                                       |  📝 SEO Blog Post (1,200 words) |
|  [⚡ Extract Clips]  |  [ Timeline Scrubber & Subtitle Edit ]|                                 |
|  [ Ingest New Video] |  [00:14:20] ============ [00:15:05]   |  [ 1-Click Export All Media ]   |
+----------------------+---------------------------------------+---------------------------------+
```

---

## 4. Database Schema & Data Models

```sql
CREATE TABLE IF NOT EXISTS video_projects (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    file_path TEXT NOT NULL,
    duration_seconds INTEGER NOT NULL,
    transcript_json TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS extracted_clips (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES video_projects(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    start_time_seconds REAL NOT NULL,
    end_time_seconds REAL NOT NULL,
    virality_score INTEGER NOT NULL,
    rendered_file_path TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 5. Tauri Native IPC Command API

| Command | Request Payload | Return Type |
| :--- | :--- | :--- |
| `import_video_file` | `{ file_path: String }` | `VideoProjectPayload` |
| `analyze_video_highlights` | `{ project_id: String }` | `Vec<ExtractedClip>` |
| `render_vertical_clip` | `{ clip_id: String, subtitle_style: String }` | `RenderReport` |
| `generate_multichannel_copy`| `{ project_id: String }` | `SocialCopyPayload` |
