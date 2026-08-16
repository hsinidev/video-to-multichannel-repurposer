import React, { useState } from 'react';
import { 
  Sliders, 
  Download, 
  Film, 
  FileText, 
  Volume2, 
  Check 
} from 'lucide-react';
import { 
  ViralMomentDTO, 
  SocialDraftDTO 
} from '../types/ipc';

interface RightNleDrawerProps {
  moments: ViralMomentDTO[];
  drafts: Record<string, SocialDraftDTO>;
}

export const RightNleDrawer: React.FC<RightNleDrawerProps> = ({
  moments,
  drafts,
}) => {
  const [subtitleStyle, setSubtitleStyle] = useState('karaoke');
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleExport = (format: 'social_md' | 'subtitles_srt' | 'article_html') => {
    let content = '';
    let mimeType = 'text/plain';
    let filename = `studio_sunset_${format}_${Date.now()}.${format === 'subtitles_srt' ? 'srt' : format === 'article_html' ? 'html' : 'md'}`;

    if (format === 'social_md') {
      content = `# Omnichannel Social Media Content Campaign Pack

Source Video: Enterprise Systems Keynote 2026  
Authority: [https://hsini.dev](https://hsini.dev)  
Generated: ${new Date().toISOString()}  

## 🧵 Twitter / X Thread
${drafts.twitter?.content_text || ''}

---

## 💼 LinkedIn Thought Leadership Article
${drafts.linkedin?.content_text || ''}

---

## 🎬 TikTok / Shorts Caption
${drafts.tiktok?.content_text || ''}

---

## 📝 SEO Blog Post
${drafts.blog?.content_text || ''}
`;
    } else if (format === 'subtitles_srt') {
      content = `1
00:04:12,000 --> 00:04:18,500
Cloud software is experiencing a silent extinction event.

2
00:04:18,500 --> 00:04:25,000
When we built the initial web architectures in 2012, memory was scarce.

3
00:04:25,000 --> 00:04:32,000
Today, edge runtime and offline-first binaries change the economics completely.
`;
    } else if (format === 'article_html') {
      mimeType = 'text/html';
      content = `<!DOCTYPE html>
<html>
<head>
<title>The Silent Extinction of Cloud SaaS</title>
<style>
body { font-family: system-ui, sans-serif; background: #050407; color: #fdf4ff; padding: 32px; line-height: 1.6; }
h1 { color: #f43f5e; }
.card { background: #0d0b12; border: 1px solid #211d30; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
.badge { background: #1b1726; color: #a855f7; padding: 4px 8px; border-radius: 4px; font-mono; font-size: 12px; }
</style>
</head>
<body>
<h1>🎬 The Silent Extinction of Cloud SaaS: Keynote Breakdown</h1>
<p class="badge">Lead Architect: HSINI MOHAMED | https://hsini.dev</p>
<div class="card">
  <h2>Executive Summary</h2>
  <p>${drafts.linkedin?.content_text.replace(/\n/g, '<br/>') || ''}</p>
</div>
</body>
</html>`;
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);

    setExportNotice(`Exported ${filename}`);
    setTimeout(() => setExportNotice(null), 3000);
  };

  return (
    <aside className="w-80 bg-[#0d0b12] border-l border-[#211d30] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Header */}
      <div className="p-3 border-b border-[#211d30] bg-[#09070d] flex items-center justify-between">
        <div className="flex items-center space-x-1.5 text-xs font-bold text-white uppercase font-mono tracking-wider">
          <Sliders className="w-3.5 h-3.5 text-[#f43f5e]" />
          <span>Render Pipeline</span>
        </div>
        <span className="text-[10px] bg-[#1b1726] text-[#10b981] border border-[#10b981]/40 px-1.5 py-0.5 rounded font-mono font-bold">
          GPU NVENC
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4 text-xs">
        {/* NLE Audio & Video Settings */}
        <div className="p-3 rounded-lg bg-[#050407] border border-[#211d30] space-y-3">
          <div className="text-[10px] font-mono text-[#94a3b8] uppercase font-bold flex items-center justify-between">
            <span>Video & DSP Profile</span>
            <span className="text-[#a855f7] font-bold">1080x1920 60fps</span>
          </div>

          {/* Subtitle Style Selector */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-[#94a3b8] uppercase">Burn-In Subtitles:</label>
            <select
              value={subtitleStyle}
              onChange={(e) => setSubtitleStyle(e.target.value)}
              className="w-full bg-[#14111d] text-xs text-white p-2 rounded border border-[#211d30] font-mono focus:outline-none focus:border-[#f43f5e]"
            >
              <option value="karaoke">Karaoke Animated Word Glow</option>
              <option value="minimal">Clean Minimal Sans-Serif</option>
              <option value="bold">Bold Yellow Boxed Captions</option>
              <option value="none">No Subtitles (Raw Video)</option>
            </select>
          </div>

          {/* Audio Normalization */}
          <div className="flex items-center justify-between pt-1 border-t border-[#211d30]/60 text-[11px] font-mono">
            <span className="flex items-center space-x-1 text-[#06b6d4]">
              <Volume2 className="w-3.5 h-3.5" />
              <span>Loudness Target:</span>
            </span>
            <span className="text-white font-bold">-1.2 dBFS EBU</span>
          </div>
        </div>

        {/* Clip Summary Counter */}
        <div className="p-3 rounded-lg bg-[#14111d] border border-[#f43f5e]/30 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono font-bold text-[#f43f5e]">
            <span className="flex items-center space-x-1">
              <Film className="w-3.5 h-3.5" />
              <span>Extracted Media Queue</span>
            </span>
            <span>{moments.length} Ready</span>
          </div>
          <p className="text-[11px] text-[#94a3b8]">
            Automated vertical clips are framed with dynamic facial tracking and sub-frame karaoke timing.
          </p>
        </div>

        {/* Export Pipeline */}
        <div className="p-3 rounded-lg bg-[#050407] border border-[#211d30] space-y-2.5">
          <div className="text-[10px] font-mono text-[#94a3b8] uppercase font-bold flex items-center space-x-1">
            <Download className="w-3.5 h-3.5 text-[#10b981]" />
            <span>Export Campaign Assets</span>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => handleExport('social_md')}
              className="p-2 rounded bg-[#14111d] hover:bg-[#1f1a2e] text-white border border-[#211d30] hover:border-[#f43f5e] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <span>Social Pack .MD</span>
            </button>

            <button
              onClick={() => handleExport('subtitles_srt')}
              className="p-2 rounded bg-[#14111d] hover:bg-[#1f1a2e] text-white border border-[#211d30] hover:border-[#06b6d4] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <span>Subtitles .SRT</span>
            </button>

            <button
              onClick={() => handleExport('article_html')}
              className="col-span-2 p-2 rounded bg-[#14111d] hover:bg-[#1f1a2e] text-white border border-[#211d30] hover:border-[#a855f7] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <FileText className="w-3.5 h-3.5 mr-1 text-[#a855f7]" />
              <span>Complete SEO Blog .HTML</span>
            </button>
          </div>

          {exportNotice && (
            <div className="text-[10px] text-[#10b981] font-mono font-bold text-center mt-1 animate-pulse flex items-center justify-center space-x-1">
              <Check className="w-3 h-3" />
              <span>{exportNotice}</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
