import React, { useState, useEffect } from 'react';
import { 
  ViralMomentDTO, 
  SocialDraftDTO, 
  StudioMetricsDTO, 
  FilterMatrixState 
} from './types/ipc';
import { 
  fetchViralMoments, 
  renderVerticalClip, 
  DEFAULT_MOMENTS, 
  DEFAULT_DRAFTS, 
  INITIAL_METRICS 
} from './services/tauri';
import { TopCommandHeader } from './components/TopCommandHeader';
import { LeftFilterSidebar } from './components/LeftFilterSidebar';
import { CenterStudioWorkspace } from './components/CenterStudioWorkspace';
import { RightNleDrawer } from './components/RightNleDrawer';
import { AISettingsModal } from './components/AISettingsModal';
import { DeveloperFooter } from './components/DeveloperFooter';

export const App: React.FC = () => {
  const [moments, setMoments] = useState<ViralMomentDTO[]>(DEFAULT_MOMENTS);
  const [selectedMomentId, setSelectedMomentId] = useState<string | null>(DEFAULT_MOMENTS[0]?.id || null);
  const [drafts] = useState<Record<string, SocialDraftDTO>>(DEFAULT_DRAFTS);
  const [metrics] = useState<StudioMetricsDTO>(INITIAL_METRICS);
  const [isScanning, setIsScanning] = useState(false);
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  const initialFilterState: FilterMatrixState = {
    searchQuery: '',
    selectedPlatforms: [],
    minViralityScore: 0,
    aspectRatio: 'all',
    karaokeOnly: false,
  };

  const [filters, setFilters] = useState<FilterMatrixState>(initialFilterState);

  useEffect(() => {
    fetchViralMoments('PRJ-9012').then((data) => {
      if (data && data.length > 0) {
        setMoments(data);
        setSelectedMomentId(data[0].id);
      }
    });
  }, []);

  const handleSelectMoment = (id: string) => {
    setSelectedMomentId(id);
  };

  const handleUpdateFilters = (newFilters: Partial<FilterMatrixState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilterState);
  };

  const handleScanHooks = async () => {
    setIsScanning(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsScanning(false);
  };

  const handleRenderClip = async (momentId: string) => {
    await renderVerticalClip(momentId, 'karaoke');
  };

  const selectedMoment = moments.find((m) => m.id === selectedMomentId) || null;

  return (
    <div className="flex flex-col h-screen w-screen bg-[#050407] text-[#fdf4ff] overflow-hidden">
      {/* Top Command Bar */}
      <TopCommandHeader
        metrics={metrics}
        isScanning={isScanning}
        onScanHooks={handleScanHooks}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left 15-Point Filter Sidebar & Viral Moments Queue */}
        <LeftFilterSidebar
          moments={moments}
          selectedMomentId={selectedMomentId}
          onSelectMoment={handleSelectMoment}
          filters={filters}
          onUpdateFilters={handleUpdateFilters}
          onResetFilters={handleResetFilters}
        />

        {/* Center Video Timeline, Audio Waveform & Omnichannel Studio */}
        <CenterStudioWorkspace
          moment={selectedMoment}
          drafts={drafts}
          onRenderClip={handleRenderClip}
        />

        {/* Right NLE Render Pipeline & Exporters */}
        <RightNleDrawer
          moments={moments}
          drafts={drafts}
        />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
};
