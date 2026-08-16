import React from 'react';
import { 
  Filter, 
  Search, 
  RotateCcw, 
  Flame, 
  Film, 
  Clock 
} from 'lucide-react';
import { 
  FilterMatrixState, 
  ViralMomentDTO, 
  SocialPlatform 
} from '../types/ipc';

interface LeftFilterSidebarProps {
  moments: ViralMomentDTO[];
  selectedMomentId: string | null;
  onSelectMoment: (id: string) => void;
  filters: FilterMatrixState;
  onUpdateFilters: (newFilters: Partial<FilterMatrixState>) => void;
  onResetFilters: () => void;
}

export const LeftFilterSidebar: React.FC<LeftFilterSidebarProps> = ({
  moments,
  selectedMomentId,
  onSelectMoment,
  filters,
  onUpdateFilters,
  onResetFilters,
}) => {
  const togglePlatform = (p: SocialPlatform) => {
    const next = filters.selectedPlatforms.includes(p)
      ? filters.selectedPlatforms.filter((item) => item !== p)
      : [...filters.selectedPlatforms, p];
    onUpdateFilters({ selectedPlatforms: next });
  };

  const filtered = moments.filter((m) => {
    if (m.virality_score < filters.minViralityScore) return false;

    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const match =
        m.hook_title.toLowerCase().includes(q) ||
        m.transcript_preview.toLowerCase().includes(q) ||
        m.start_timecode.toLowerCase().includes(q);
      if (!match) return false;
    }

    return true;
  });

  return (
    <aside className="w-84 bg-[#0d0b12] border-r border-[#211d30] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Header & Search */}
      <div className="p-3 border-b border-[#211d30] bg-[#09070d] space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-white uppercase font-mono tracking-wider">
            <Filter className="w-3.5 h-3.5 text-[#f43f5e]" />
            <span>15-Point Media Matrix</span>
          </div>
          <button
            onClick={onResetFilters}
            className="text-[11px] text-[#94a3b8] hover:text-[#f43f5e] flex items-center space-x-1 transition"
            title="Reset media matrix filters"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        {/* Search Field */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#94a3b8] absolute left-2.5 top-2.5" />
          <input
            type="text"
            placeholder="Search Viral Hooks, Speech, Timecode..."
            value={filters.searchQuery}
            onChange={(e) => onUpdateFilters({ searchQuery: e.target.value })}
            className="w-full bg-[#14111d] text-xs text-white placeholder-[#94a3b8] pl-8 pr-2.5 py-1.5 rounded border border-[#211d30] focus:outline-none focus:border-[#f43f5e]"
          />
        </div>
      </div>

      {/* Filter Controls */}
      <div className="p-3 border-b border-[#211d30] bg-[#0b0910] space-y-3 text-[11px] overflow-y-auto max-h-48">
        {/* Target Platforms */}
        <div>
          <div className="text-[10px] text-[#94a3b8] font-mono uppercase font-bold mb-1.5">
            Distribution Channels
          </div>
          <div className="flex flex-wrap gap-1">
            {(['twitter', 'linkedin', 'tiktok', 'blog'] as const).map((p) => {
              const active = filters.selectedPlatforms.includes(p);
              return (
                <button
                  key={p}
                  onClick={() => togglePlatform(p)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition border capitalize ${
                    active
                      ? 'bg-[#f43f5e]/30 text-[#f43f5e] border-[#f43f5e]'
                      : 'bg-[#14111d] text-[#94a3b8] border-[#211d30] hover:border-[#94a3b8]'
                  }`}
                >
                  {p}
                </button>
              );
            })}
          </div>
        </div>

        {/* Aspect Ratio Framing */}
        <div>
          <div className="text-[10px] text-[#94a3b8] font-mono uppercase font-bold mb-1.5">
            Aspect Framing
          </div>
          <div className="grid grid-cols-3 gap-1 text-[10px] font-mono">
            {(['all', '9:16', '16:9'] as const).map((r) => (
              <button
                key={r}
                onClick={() => onUpdateFilters({ aspectRatio: r })}
                className={`py-0.5 text-center rounded border uppercase transition ${
                  filters.aspectRatio === r
                    ? 'bg-[#a855f7]/30 text-[#a855f7] border-[#a855f7]'
                    : 'bg-[#14111d] text-[#94a3b8] border-[#211d30]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Extracted Viral Moments Stream */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        <div className="flex items-center justify-between px-1 text-[10px] text-[#94a3b8] font-mono uppercase font-bold">
          <span>Viral Moments ({filtered.length})</span>
          <span className="flex items-center space-x-1 text-[#f43f5e]">
            <Flame className="w-3 h-3" />
            <span>AI Virality Scored</span>
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="p-6 text-center text-[#94a3b8] text-xs">
            <Film className="w-8 h-8 mx-auto text-[#211d30] mb-2" />
            <p>No clips match current filter parameters.</p>
          </div>
        ) : (
          filtered.map((m) => {
            const isSelected = m.id === selectedMomentId;

            return (
              <div
                key={m.id}
                onClick={() => onSelectMoment(m.id)}
                className={`p-3 rounded-lg border transition cursor-pointer relative ${
                  isSelected
                    ? 'bg-[#1e172a] border-[#f43f5e] shadow-md shadow-rose-500/10'
                    : 'bg-[#14111d] border-[#211d30] hover:border-[#352e4d]'
                }`}
              >
                {/* Virality Score & Timecode */}
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-1 text-xs font-mono font-bold text-[#f59e0b]">
                    <Flame className="w-3 h-3 text-[#f43f5e]" />
                    <span>Virality: {m.virality_score}%</span>
                  </div>
                  <span className="text-[10px] text-[#06b6d4] font-mono flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{m.duration_seconds.toFixed(0)}s</span>
                  </span>
                </div>

                {/* Hook Title */}
                <div className="text-xs font-bold text-white tracking-wide line-clamp-1 mb-1">
                  {m.hook_title}
                </div>

                {/* Timecode Sub-bar */}
                <div className="text-[10px] text-[#94a3b8] font-mono flex items-center justify-between pt-1.5 border-t border-[#211d30]/60">
                  <span>{m.start_timecode}</span>
                  <span className="text-[#a855f7] font-bold">9:16 Shorts Ready</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};
