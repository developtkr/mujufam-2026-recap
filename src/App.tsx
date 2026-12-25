import { useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { AmbientCanvas } from './components/AmbientCanvas';
import { FloatingNav } from './components/FloatingNav';
import { StoryWrappedModal } from './components/StoryWrappedModal';
import { HeroSection } from './components/HeroSection';
import { TimelineSection } from './components/TimelineSection';
import { HistoryAndHeatmapSection } from './components/HistoryAndHeatmapSection';
import { SpeechLabSection } from './components/SpeechLabSection';
import { ChemistryNetworkSection } from './components/ChemistryNetworkSection';
import { MemberPokedexSection } from './components/MemberPokedexSection';
import { HallOfFameSection } from './components/HallOfFameSection';
import { AwardsAndQuizSection } from './components/AwardsAndQuizSection';

export default function App() {
  const [storyOpen, setStoryOpen] = useState(false);
  const [gryTrigger, setGryTrigger] = useState(0);

  const handleTriggerGry = useCallback(() => {
    setGryTrigger((n) => n + 1);
    confetti({
      particleCount: 45,
      spread: 70,
      origin: { y: 0.72 },
      colors: ['#FEE500', '#00F5A0', '#00E5FF', '#FF4D6D'],
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#06070d] bg-editorial-grid text-white">
      <AmbientCanvas gryTrigger={gryTrigger} />

      <FloatingNav
        onOpenStory={() => setStoryOpen(true)}
        onTriggerGry={handleTriggerGry}
      />

      <StoryWrappedModal open={storyOpen} onClose={() => setStoryOpen(false)} />

      <main className="relative z-10">
        <HeroSection
          onOpenStory={() => setStoryOpen(true)}
          onTriggerGry={handleTriggerGry}
        />
        <TimelineSection />
        <HistoryAndHeatmapSection />
        <SpeechLabSection onTriggerGry={handleTriggerGry} />
        <ChemistryNetworkSection />
        <MemberPokedexSection />
        <HallOfFameSection />
        <AwardsAndQuizSection
          onOpenStory={() => setStoryOpen(true)}
          onTriggerGry={handleTriggerGry}
        />
      </main>
    </div>
  );
}
