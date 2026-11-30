import {
  PFlyout,
  PButton,
  PHeading,
  PLink,
  PLinkTile,
  PText,
} from '@porsche-design-system/components-react';
import { useRef, useState } from 'react';
import WheelProductCatalog from '../features/wheels/components/WheelProductCatalog';

const rallyVideoUrl = 'https://www.pexels.com/download/video/30400236/';
const rallyPosterUrl =
  'https://images.pexels.com/videos/30400147/pexels-photo-30400147.jpeg?auto=compress&dpr=1&h=750&w=1260';

export default function App() {
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleVideo = () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  return (
    <>
      <header>
        <PHeading tag="h1" size="xl">
          MERCURIUS
        </PHeading>
        <PText>WHEEL DESIGN / PERFORMANCE</PText>
        <PButton
          type="button"
          variant="secondary"
          aria-expanded={navigationOpen}
          aria-controls="site-navigation"
          onClick={() => setNavigationOpen(true)}
        >
          Menu
        </PButton>
      </header>

      <PFlyout
        open={navigationOpen}
        position="start"
        aria={{ 'aria-label': 'Mercurius site navigation' }}
        onDismiss={() => setNavigationOpen(false)}
      >
        <div slot="header">
          <PHeading tag="h2" size="lg">
            MERCURIUS
          </PHeading>
        </div>
        <nav id="site-navigation" aria-label="Main navigation">
          <PLink href="#experience" onClick={() => setNavigationOpen(false)}>
            Racing experience
          </PLink>
          <PLink href="#wheel-catalog" onClick={() => setNavigationOpen(false)}>
            Wheel product catalog
          </PLink>
        </nav>
      </PFlyout>

      <section id="experience" aria-label="Racing experience">
        <PLinkTile
          href="#wheel-catalog"
          label="Explore the wheel product catalog"
          description="Precision in motion. Explore wheel designs shaped by performance, structure and style."
          aspectRatio="16/9"
          gradient
        >
          <PText slot="header">MERCURIUS / PERFORMANCE</PText>
          <video
            ref={videoRef}
            src={rallyVideoUrl}
            poster={rallyPosterUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-label="Rally car racing across a muddy track"
            onPlay={() => setVideoPlaying(true)}
            onPause={() => setVideoPlaying(false)}
          />
        </PLinkTile>
        <PButton type="button" variant="secondary" onClick={toggleVideo}>
          {videoPlaying ? 'Pause video' : 'Play video'}
        </PButton>
        <PText>
          Racing footage: Harvey Tan Villarino via Pexels.{' '}
          <PLink href="https://www.pexels.com/video/exciting-rally-car-racing-on-muddy-track-30400147/" target="_blank" rel="noreferrer">
            View original video and license
          </PLink>
        </PText>
      </section>

      <WheelProductCatalog />
    </>
  );
}
