import React from 'react';
import { 
  Film, 
  Clock, 
  Cpu, 
  Sparkles, 
  Settings, 
  Flame 
} from 'lucide-react';
import { StudioMetricsDTO } from '../types/ipc';

interface TopCommandHeaderProps {
  metrics: StudioMetricsDTO;
  isScanning: boolean;
  onScanHooks: () => void;
  onOpenAISettings: () => void;
}

export const TopCommandHeader: React.FC<TopCommandHeaderProps> = ({
  metrics,
  isScanning,
  onScanHooks,
  onOpenAISettings,
}) => {
  return (
    <header className="h-16 bg-[#0d0b12] border-b border-[#211d30] px-4 flex items-center justify-between select-none relative z-20">
      {/* Brand & Studio Identity */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-lg bg-[#050407] border border-[#f43f5e] flex items-center justify-center shadow-lg shadow-rose-500/10">
          <Film className="w-5 h-5 text-[#f43f5e]" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
              Studio Sunset
            </h1>
            <span className="text-[10px] bg-[#1b1726] text-[#f43f5e] border border-[#f43f5e]/40 px-1.5 py-0.5 rounded font-mono font-semibold">
              STUDIO-15
            </span>
          </div>
          <p className="text-[11px] text-[#94a3b8] flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f43f5e] animate-pulse"></span>
            <span>Multimodal Video Repurposing & Omnichannel NLE Cockpit</span>
          </p>
        </div>
      </div>

      {/* Real-Time Studio Telemetry */}
      <div className="hidden lg:flex items-center space-x-6">
        <div className="flex items-center space-x-2.5 bg-[#050407] px-3 py-1.5 rounded-lg border border-[#211d30]">
          <Clock className="w-4 h-4 text-[#f43f5e]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">SMPTE Timecode</div>
            <div className="text-xs font-bold text-white font-mono">{metrics.smpte_timecode}</div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 bg-[#050407] px-3 py-1.5 rounded-lg border border-[#211d30]">
          <Film className="w-4 h-4 text-[#a855f7]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">Source Length</div>
            <div className="text-xs font-bold text-[#fdf4ff] font-mono">{metrics.total_duration_str} (1080p)</div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 bg-[#050407] px-3 py-1.5 rounded-lg border border-[#211d30]">
          <Flame className="w-4 h-4 text-[#f59e0b]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">Extracted Shorts</div>
            <div className="text-xs font-bold text-[#f59e0b] font-mono">{metrics.viral_moments_count} High-Hook Clips</div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 bg-[#050407] px-3 py-1.5 rounded-lg border border-[#211d30]">
          <Cpu className="w-4 h-4 text-[#10b981]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">GPU Encoder</div>
            <div className="text-xs font-bold text-[#10b981] font-mono">NVENC Active</div>
          </div>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-2.5">
        <button
          onClick={onScanHooks}
          disabled={isScanning}
          className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition shadow-md ${
            isScanning
              ? 'bg-[#1b1726] text-[#94a3b8] cursor-not-allowed'
              : 'bg-[#f43f5e] hover:bg-[#e11d48] text-white shadow-rose-500/20'
          }`}
        >
          <Sparkles className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
          <span>{isScanning ? 'Scanning Waves...' : 'Scan Viral Hooks'}</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-1.5 bg-[#1b1726] hover:bg-[#252033] text-[#94a3b8] hover:text-white border border-[#211d30] rounded-lg transition shadow-sm"
          title="Configure Multimodal AI Models"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
