import { Suspense, lazy } from 'react';
import { AnimatePresence } from 'motion/react';
import { CosmicBackdrop } from './components/CosmicBackdrop';
import { Header } from './components/Header';
import { Login } from './components/Login';
import { useAudio } from './hooks/useAudio';
import { BirthdayStage, useBirthdayFlow } from './hooks/useBirthdayFlow';

const ChopperIntro = lazy(() =>
  import('./components/ChopperIntro').then((m) => ({ default: m.ChopperIntro }))
);
const BirthdayStart = lazy(() =>
  import('./components/BirthdayStart').then((m) => ({ default: m.BirthdayStart }))
);
const Gallery = lazy(() =>
  import('./components/Gallery').then((m) => ({ default: m.Gallery }))
);
const MessageSlider = lazy(() =>
  import('./components/MessageSlider').then((m) => ({ default: m.MessageSlider }))
);
const Finale = lazy(() =>
  import('./components/Finale').then((m) => ({ default: m.Finale }))
);

function StageFallback() {
  return (
    <div className="relative z-10 min-h-[60vh] w-full flex items-center justify-center text-[#C9A227] text-sm tracking-[0.2em]">
      OPENING CHAPTER...
    </div>
  );
}

export default function App() {
  const { stage, highestReachedIndex, goToStage, restartExperience } =
    useBirthdayFlow();
  const {
    isMuted,
    toggleMute,
    startBackgroundMusic,
    playEffect,
    stopHelicopter,
  } = useAudio();

  const transitionTo = (next: BirthdayStage) => {
    startBackgroundMusic();
    playEffect('transition');
    goToStage(next);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#060D1A] text-[#F5F0E8] flex flex-col">
      <CosmicBackdrop />

      <Header
        currentStage={stage}
        highestReachedIndex={highestReachedIndex}
        isMuted={isMuted}
        onToggleMute={toggleMute}
        onNavigate={transitionTo}
      />

      <Suspense fallback={<StageFallback />}>
        <AnimatePresence mode="wait">
          {stage === 'login' && (
            <Login
              key="login"
              onUserInteract={startBackgroundMusic}
              onTapSound={() => playEffect('tap')}
              onUnlockSound={() => playEffect('unlock')}
              onErrorSound={() => playEffect('error')}
              onUnlock={() => transitionTo('chopper')}
            />
          )}

          {stage === 'chopper' && (
            <ChopperIntro
              key="chopper"
              onStartAudio={() => playEffect('helicopter')}
              onStopAudio={stopHelicopter}
              onComplete={() => transitionTo('welcome')}
            />
          )}

          {stage === 'welcome' && (
            <BirthdayStart
              key="welcome"
              onStart={() => transitionTo('gallery')}
            />
          )}

          {stage === 'gallery' && (
            <Gallery
              key="gallery"
              onSwipeSound={() => playEffect('swipe')}
              onNextChapter={() => transitionTo('messages')}
            />
          )}

          {stage === 'messages' && (
            <MessageSlider
              key="messages"
              onSwipeSound={() => playEffect('swipe')}
              onUnsealSound={() => playEffect('unseal')}
              onNextChapter={() => transitionTo('finale')}
            />
          )}

          {stage === 'finale' && (
            <Finale
              key="finale"
              onCorkPopSound={() => playEffect('cork-pop')}
              onCelebrationSound={() => playEffect('celebration')}
              onReplay={() => {
                playEffect('transition');
                restartExperience();
              }}
            />
          )}
        </AnimatePresence>
      </Suspense>
    </div>
  );
}
