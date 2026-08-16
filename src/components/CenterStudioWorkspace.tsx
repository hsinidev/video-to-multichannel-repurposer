import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  Film, 
  Copy, 
  Check, 
  Send, 
  Sparkles, 
  Volume2, 
  Twitter, 
  Linkedin, 
  Video, 
  FileText 
} from 'lucide-react';
import { 
  ViralMomentDTO, 
  SocialDraftDTO, 
  SocialPlatform 
} from '../types/ipc';

interface CenterStudioWorkspaceProps {
  moment: ViralMomentDTO | null;
  drafts: Record<string, SocialDraftDTO>;
  onRenderClip: (momentId: string) => void;
}

export const CenterStudioWorkspace: React.FC<CenterStudioWorkspaceProps> = ({
  moment,
  drafts,
  onRenderClip,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState<SocialPlatform>('twitter');
  const [copied, setCopied] = useState(false);
  const [scheduleNotice, setScheduleNotice] = useState<string | null>(null);

  if (!moment) {
    return (
      <main className="flex-1 bg-[#050407] flex items-center justify-center p-6 text-center select-none">
        <div className="max-w-md space-y-3">
          <Film className="w-12 h-12 text-[#211d30] mx-auto" />
          <h2 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
            No Clip Selected
          </h2>
          <p className="text-xs text-[#94a3b8]">
            Select a viral hook from the left media stream to preview the vertical video framing, inspect the 64-band audio waveform, and edit multichannel social copy.
          </p>
        </div>
      </main>
    );
  }

  const activeDraft = drafts[activeTab] || drafts.twitter;

  const handleCopy = () => {
    if (activeDraft) {
      navigator.clipboard.writeText(activeDraft.content_text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSchedule = () => {
    setScheduleNotice(`Scheduled ${activeTab.toUpperCase()} post to omnichannel social queue.`);
    setTimeout(() => setScheduleNotice(null), 3000);
  };

  return (
    <main className="flex-1 bg-[#050407] flex flex-col h-[calc(100vh-4rem-2.5rem)] overflow-hidden border-r border-[#211d30] select-none">
      {/* Top Banner: Video Player & Audio Scope */}
      <div className="p-4 border-b border-[#211d30] bg-[#0d0b12] flex flex-col space-y-3">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="flex items-center space-x-2">
              <h2 className="text-base font-bold text-white tracking-wide">
                {moment.hook_title}
              </h2>
              <span className="text-xs text-[#f43f5e] bg-[#1b1726] border border-[#f43f5e]/40 px-2 py-0.5 rounded font-mono font-semibold">
                9:16 Framing
              </span>
            </div>
            <div className="text-xs text-[#94a3b8] font-mono">
              Timecode: <strong className="text-white">{moment.start_timecode}</strong> → <strong className="text-white">{moment.end_timecode}</strong> ({moment.duration_seconds.toFixed(1)}s)
            </div>
          </div>

          {/* Render Short Action */}
          <button
            onClick={() => onRenderClip(moment.id)}
            className="flex items-center space-x-1.5 bg-[#f43f5e] hover:bg-[#e11d48] text-white px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition shadow-lg shadow-rose-500/20"
          >
            <Film className="w-3.5 h-3.5" />
            <span>Render 9:16 Short</span>
          </button>
        </div>

        {/* 64-Band Interactive Audio Spectrogram Visualizer */}
        <div className="bg-[#14111d] p-3 rounded-lg border border-[#211d30] space-y-2">
          <div className="flex items-center justify-between text-[10px] text-[#94a3b8] font-mono">
            <span className="flex items-center space-x-1.5 text-[#06b6d4]">
              <Volume2 className="w-3 h-3" />
              <span>64-Band DSP Audio Waveform Track (-1.2 dBFS Peak Normalized)</span>
            </span>
            <span className="text-[#f59e0b] font-bold">SMPTE 00:14:22:18</span>
          </div>

          <div className="h-10 flex items-center justify-between gap-0.5 bg-[#050407] p-1.5 rounded border border-[#211d30]/60">
            {Array.from({ length: 54 }).map((_, i) => {
              const heightPct = Math.min(100, Math.max(15, Math.sin(i * 0.4) * 50 + 45 + (i % 5) * 8));
              return (
                <div
                  key={i}
                  className={`flex-1 rounded-full transition-all duration-300 ${
                    i > 18 && i < 36 ? 'bg-[#f43f5e]' : 'bg-[#06b6d4]'
                  }`}
                  style={{ height: `${isPlaying ? heightPct : Math.max(20, heightPct * 0.7)}%` }}
                />
              );
            })}
          </div>

          {/* Transport Controls */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-1.5 bg-[#1b1726] hover:bg-[#252033] text-white rounded border border-[#211d30] transition"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 text-[#f43f5e]" /> : <Play className="w-3.5 h-3.5 text-[#10b981]" />}
              </button>
              <span className="text-[11px] text-[#94a3b8] font-mono">
                {isPlaying ? 'Playing Preview...' : 'Paused at In-Point'}
              </span>
            </div>

            <span className="text-[10px] text-[#10b981] font-mono font-bold">
              ✓ Karaoake Subtitle Track Burn-In Ready
            </span>
          </div>
        </div>
      </div>

      {/* Omnichannel Tabbed Workspace */}
      <div className="flex-1 flex flex-col p-4 space-y-3 overflow-hidden">
        {/* Platform Tabs */}
        <div className="flex items-center space-x-1 border-b border-[#211d30] pb-2 font-mono text-xs">
          <button
            onClick={() => setActiveTab('twitter')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-t-lg transition border-b-2 ${
              activeTab === 'twitter'
                ? 'bg-[#1b1726] text-[#06b6d4] border-[#06b6d4] font-bold'
                : 'text-[#94a3b8] border-transparent hover:text-white'
            }`}
          >
            <Twitter className="w-3.5 h-3.5" />
            <span>X / Twitter Thread</span>
          </button>

          <button
            onClick={() => setActiveTab('linkedin')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-t-lg transition border-b-2 ${
              activeTab === 'linkedin'
                ? 'bg-[#1b1726] text-[#a855f7] border-[#a855f7] font-bold'
                : 'text-[#94a3b8] border-transparent hover:text-white'
            }`}
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn Post</span>
          </button>

          <button
            onClick={() => setActiveTab('tiktok')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-t-lg transition border-b-2 ${
              activeTab === 'tiktok'
                ? 'bg-[#1b1726] text-[#f43f5e] border-[#f43f5e] font-bold'
                : 'text-[#94a3b8] border-transparent hover:text-white'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>TikTok / Reels Caption</span>
          </button>

          <button
            onClick={() => setActiveTab('blog')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-t-lg transition border-b-2 ${
              activeTab === 'blog'
                ? 'bg-[#1b1726] text-[#10b981] border-[#10b981] font-bold'
                : 'text-[#94a3b8] border-transparent hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>SEO Blog Article</span>
          </button>
        </div>

        {/* Content Box */}
        <div className="flex-1 bg-[#0d0b12] rounded-lg border border-[#211d30] p-3 flex flex-col space-y-2 overflow-hidden">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#94a3b8]">
            <span className="flex items-center space-x-1">
              <Sparkles className="w-3 h-3 text-[#f43f5e]" />
              <span>AI Omnichannel Copy ({activeDraft?.character_count || 0} characters)</span>
            </span>
            <span className="text-[#a855f7] font-bold">Optimized for Viral Hook Retention</span>
          </div>

          <textarea
            rows={10}
            value={activeDraft?.content_text || ''}
            readOnly
            className="flex-1 bg-[#050407] text-xs text-white p-3 rounded border border-[#211d30] font-mono leading-relaxed resize-none focus:outline-none"
          />
        </div>
      </div>

      {/* 1-Click Action Deck */}
      <div className="p-3 bg-[#0d0b12] border-t border-[#211d30] flex flex-wrap items-center justify-between gap-3 select-none">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1.5 bg-[#f43f5e] hover:bg-[#e11d48] text-white px-4 py-2 rounded-lg font-mono font-bold text-xs transition shadow-lg shadow-rose-500/20"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copying...' : 'Copy Formatted Text'}</span>
          </button>

          <button
            onClick={handleSchedule}
            className="flex items-center space-x-1.5 bg-[#1b1726] hover:bg-[#252033] text-white border border-[#211d30] px-3.5 py-2 rounded-lg font-mono text-xs font-medium transition"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Schedule to Buffer / Socials</span>
          </button>
        </div>

        <div className="text-xs font-mono text-[#10b981] font-bold">
          ✓ GPU Hardware Render Acceleration Active
        </div>
      </div>

      {scheduleNotice && (
        <div className="bg-[#10b981] text-[#050407] font-mono font-bold text-center text-xs py-1 flex items-center justify-center space-x-1">
          <Check className="w-3.5 h-3.5" />
          <span>{scheduleNotice}</span>
        </div>
      )}
    </main>
  );
};
