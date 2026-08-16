export type SocialPlatform = 'twitter' | 'linkedin' | 'blog' | 'tiktok';

export interface ViralMomentDTO {
  id: string;
  start_timecode: string;
  end_timecode: string;
  duration_seconds: number;
  virality_score: number;
  hook_title: string;
  transcript_preview: string;
  rendered_video_path: string;
}

export interface SocialDraftDTO {
  id: string;
  platform: SocialPlatform;
  content_text: string;
  character_count: number;
}

export interface StudioMetricsDTO {
  smpte_timecode: string;
  total_duration_str: string;
  viral_moments_count: number;
  gpu_encoder_status: string;
  audio_peak_dbfs: number;
}

export interface FilterMatrixState {
  searchQuery: string;
  selectedPlatforms: SocialPlatform[];
  minViralityScore: number;
  aspectRatio: '9:16' | '16:9' | 'all';
  karaokeOnly: boolean;
}
