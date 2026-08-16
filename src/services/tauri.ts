import { 
  ViralMomentDTO, 
  SocialDraftDTO, 
  StudioMetricsDTO 
} from '../types/ipc';

export const isTauriEnvironment = (): boolean => {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
};

export const INITIAL_METRICS: StudioMetricsDTO = {
  smpte_timecode: '00:14:22:18',
  total_duration_str: '42m 18s',
  viral_moments_count: 4,
  gpu_encoder_status: 'NVIDIA NVENC (1080x1920 @ 60fps)',
  audio_peak_dbfs: -1.2,
};

export const DEFAULT_MOMENTS: ViralMomentDTO[] = [
  {
    id: 'CLIP-01',
    start_timecode: '00:04:12:00',
    end_timecode: '00:04:58:15',
    duration_seconds: 46.5,
    virality_score: 98.4,
    hook_title: 'The Silent Extinction of Legacy Cloud SaaS',
    transcript_preview: "Cloud software is experiencing a silent extinction event. When we built the initial web architectures in 2012, memory was scarce and networking was expensive. Today, edge runtime and offline-first binaries change the economics completely.",
    rendered_video_path: 'dist/renders/clip_01_9x16.mp4'
  },
  {
    id: 'CLIP-02',
    start_timecode: '00:12:30:10',
    end_timecode: '00:13:15:00',
    duration_seconds: 44.7,
    virality_score: 92.1,
    hook_title: 'Why Rust SIMD Destroys Node.js in Enterprise AI',
    transcript_preview: "If your database synchronization takes 400 milliseconds, your user interface will stutter. By compiling SIMD byte-level field diffing in Rust, our latency dropped from 400ms down to 0.38 milliseconds.",
    rendered_video_path: 'dist/renders/clip_02_9x16.mp4'
  },
  {
    id: 'CLIP-03',
    start_timecode: '00:28:44:00',
    end_timecode: '00:29:30:20',
    duration_seconds: 46.3,
    virality_score: 86.8,
    hook_title: 'The 3-Year Enterprise Horizon for Autonomous Agents',
    transcript_preview: "In three years, no Fortune 500 company will run disconnected chatbots. The real enterprise value lies in deterministic Human-in-the-Loop approval gates and air-gapped stateful workflows.",
    rendered_video_path: 'dist/renders/clip_03_9x16.mp4'
  }
];

export const DEFAULT_DRAFTS: Record<string, SocialDraftDTO> = {
  twitter: {
    id: 'DFT-TW-01',
    platform: 'twitter',
    content_text: `Cloud software is experiencing a silent extinction event. 🧵👇

Here are 3 architectural reasons why offline-first edge binaries will replace legacy web dashboards by 2027:

1/ Zero-latency execution: Compiling local Rust cores reduces IPC diff times from 400ms to 0.38ms.
2/ Air-gapped privacy: SOC2 Type II compliance mandates that customer PII never leaves the local machine.
3/ No server bills: When client machines execute workloads locally, SaaS gross margins jump to 94%.

Watch the full 42-minute keynote breakdown: https://hsini.dev`,
    character_count: 489
  },
  linkedin: {
    id: 'DFT-LI-01',
    platform: 'linkedin',
    content_text: `Are we witnessing the end of centralized cloud SaaS architecture?

During our annual Enterprise Systems Keynote, we revealed our performance benchmarks comparing cloud webhooks against compiled native desktop binaries.

Key Takeaways:
• Rust SIMD Field Diffing: Sub-0.38ms P99 latency.
• Zero-Cloud Reliance: Embedded SQLite WAL mode functions 100% offline.
• Data Privacy: Air-gapped security that satisfies stringent compliance requirements.

Engineering teams spend millions maintaining microservice clusters for tasks that modern personal computers can compute in microseconds.

How is your engineering team approaching local-first architecture this year?

#SystemsArchitecture #RustLang #EnterpriseSoftware #DevOps #hsiniDev`,
    character_count: 734
  },
  tiktok: {
    id: 'DFT-TT-01',
    platform: 'tiktok',
    content_text: `Why legacy SaaS is DYING in 2026 💀⚡

Stop building slow web dashboards when you can run native compiled Rust at 0.38ms! #coding #developer #softwareengineer #tech #rustlang #productivity`,
    character_count: 172
  },
  blog: {
    id: 'DFT-BL-01',
    platform: 'blog',
    content_text: `# The Silent Extinction of Cloud SaaS: The Rise of Native Workstations

In this executive keynote breakdown, Lead Systems Architect **HSINI MOHAMED** explores why enterprise software is rapidly shifting from bloated cloud SaaS to high-throughput, offline-first native desktop workstations.

## 1. The Physics of Latency
Web applications struggle with DOM reflows and round-trip HTTP latency. By utilizing Rust with Tauri v2, applications achieve true native performance.

## 2. Air-Gapped Privacy & SOC2 Compliance
Enterprises no longer want their customer data hosted on third-party multi-tenant databases.

## 3. Summary & Roadmap
Access all 50 enterprise standalone executables at [https://hsini.dev](https://hsini.dev).`,
    character_count: 780
  }
};

export async function fetchViralMoments(projectId: string): Promise<ViralMomentDTO[]> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<ViralMomentDTO[]>('fetch_viral_moments', { projectId });
    } catch (e) {
      console.warn('Tauri IPC fetch_viral_moments fallback:', e);
    }
  }
  return DEFAULT_MOMENTS;
}

export async function renderVerticalClip(momentId: string, style: string): Promise<string> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<string>('render_vertical_clip', { momentId, style });
    } catch (e) {
      console.warn('Tauri IPC render_vertical_clip fallback:', e);
    }
  }
  return `Rendered clip ${momentId} with ${style} subtitles.`;
}

export async function exportSocialCampaign(projectId: string, format: string): Promise<string> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<string>('export_social_campaign', { projectId, format });
    } catch (e) {
      console.warn('Tauri IPC export_social_campaign fallback:', e);
    }
  }
  return `Exported ${format}`;
}
