# Studio Sunset — Video to Multichannel Content Repurposer

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-15-rose?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Engine](https://img.shields.io/badge/Rust-FFmpeg%20GPU%20Core-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![Virality Scorer](https://img.shields.io/badge/Virality-98.4%25%20Peak%20Hook-sunset?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production%20Ready-green?style=for-the-badge)

**Multimodal Video Repurposing, 9:16 Vertical Short Extraction, 64-Band DSP Spectrogram, and Omnichannel Social Publishing.**

[Live Documentation](https://hsini.dev) • [Architecture Spec](./SPEC.md) • [Report Issue](https://github.com/hsinidev/50-exe-projects/issues)

</div>

---

## ⚡ Overview

**Studio Sunset (`15-video-to-multichannel-repurposer`)** is a professional non-linear multimedia workstation engineered for Video Editors, Content Creators, and Social Media Directors. Powered by **Tauri v2**, an embedded **Rust FFmpeg GPU Demuxer Core**, **SQLite WAL media catalog**, and a **React 19 Studio Sunset Obsidian Cockpit**, it ingests long-form 4K/1080p keynotes, webinars, and podcasts, slices high-retention viral moments with multimodal AI scoring, renders 9:16 vertical shorts with karaoke subtitles, and generates optimized Twitter/X threads, LinkedIn thought-leadership articles, and SEO blog summaries.

---

## 🎨 Visual Identity: "Studio Sunset (Obsidian Edition)"

- **Absolute Obsidian Canvas (`#050407`)**: Ultra-deep studio space for color-accurate video editing.
- **Elevated NLE Container (`#0d0b12` / `#14111d`)**: Non-linear editor player and waveform scope containers.
- **Sunset Rose Glow (`#f43f5e`)**: Primary high-intensity viral hooks and playback indicators.
- **Synthesis Violet (`#a855f7`)**: Multimodal AI transcript processing and social thread tags.
- **DSP Audio Cyan (`#06b6d4`)**: 64-band real-time audio spectrogram visualizer tracks.
- **Viral Peak Amber (`#f59e0b`)**: High-retention opening hook markers and SMPTE timecodes.
- **Render Emerald (`#10b981`)**: GPU hardware encoding confirmation.

---


---

## 📸 Application Showcase

![Studio Sunset — Video to Multichannel Content Repurposer](./15.png)

---

## 🌟 Key Capabilities & Highlights

- 🎬 **Hardware-Accelerated 9:16 Vertical Rendering**: Slices long-form video into mobile-optimized 9:16 vertical clips with dynamic face tracking and burned-in karaoke subtitles.
- 🔊 **64-Band DSP Audio Spectrogram Visualizer**: Interactive audio waveform scope with sub-frame SMPTE timecode accuracy (`00:14:22:18`) and EBU R128 loudness normalization (`-1.2 dBFS`).
- ✍️ **Multichannel Content Generator**: 1-click generation of formatted Twitter/X threads, LinkedIn thought-leadership essays, TikTok/Reels captions, and comprehensive SEO blog posts.
- 🎛️ **15-Point Granular Media Matrix**: Filter clips by target social platform, min virality score (`0-100% 🔥`), aspect ratio (`9:16` vs `16:9`), and subtitle styling.
- 🧠 **Multimodal AI Provider Suite**: Video hook analysis and copy generation via Gemini 1.5 Pro, Whisper Large v3, GPT-4o, Claude 3.5 Sonnet, and air-gapped local Ollama (`deepseek-r1`).
- 📊 **Multi-Format Media Exporters**: 1-click export to Omnichannel Social Pack Markdown (`.md`), Timed Subtitles (`.srt`), and Complete SEO Blog HTML (`.html`).
- 📦 **100% Offline Standalone Windows Executable**: Zero cloud reliance with embedded SQLite WAL database and local FFmpeg core.

---

## 🏗️ Architecture & Pipeline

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

## 🗄️ Database Schema & Storage Protocol

| Table Name | Description | Key Indexes |
| :--- | :--- | :--- |
| `media_projects` | Video projects, source resolutions, file paths, and transcription statuses | Primary Key |
| `viral_moments` | Sliced clip timestamps, virality scores, hook titles, and rendered paths | `idx_viral_score` |
| `social_drafts` | Omnichannel copy drafts, platform categories, and character counts | `idx_social_platform` |

---

## 📦 Dual-Distribution Directory Structure

```
apps/15-video-to-multichannel-repurposer/dist/
├── desktop/
│   └── 15-video-to-multichannel-repurposer.exe   # Standalone Offline Windows Binary
└── web/
    ├── index.html                               # Production SPA entrypoint
    ├── profile.png                              # Developer Avatar Asset
    └── assets/                                  # Optimized JS/CSS bundles
```

---

## 🛠️ Getting Started

### 1. Run in Development Mode
```bash
# Start frontend dev server
pnpm dev

# Run native desktop app via Tauri
pnpm tauri dev
```

### 2. Build Standalone Offline Executable
```bash
pnpm tauri build --no-bundle
```

---

## 👨‍💻 Author & Lead Architect

**HSINI MOHAMED**  
*Lead Systems Architect & Full-Stack Developer*

- 🌐 **Master Portfolio**: [https://hsini.dev](https://hsini.dev)
- 🐙 **GitHub**: [@hsinidev](https://github.com/hsinidev)
- 💼 **LinkedIn**: [in/hsinidev](https://linkedin.com/in/hsinidev/)
- 🐦 **Twitter / X**: [@hsini_dev](https://twitter.com/hsini_dev)
- 📬 **Direct Contact**: [contact@hsini.dev](mailto:contact@hsini.dev)

---

## 📄 License
This project is licensed under the **MIT License**.
