import { PButton, PLink, PLinkTile, PText } from '@porsche-design-system/components-react';
import { useRef, useState } from 'react';

const rallyVideoUrl = 'https://www.pexels.com/download/video/30400236/';
const rallyPosterUrl =
  'https://images.pexels.com/videos/30400147/pexels-photo-30400147.jpeg?auto=compress&dpr=1&h=750&w=1260';

export default function RacingHero() {
  const [videoPlaying, setVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  };

  return (
    <section id="experience" aria-label="Racing experience">
      <PLinkTile href="#wheel-catalog" label="Explore the wheel product catalog" description="Precision in motion. Explore wheel designs shaped by performance, structure and style." aspectRatio="16/9" gradient>
        <PText slot="header">MERCURIUS / PERFORMANCE</PText>
        <video ref={videoRef} src={rallyVideoUrl} poster={rallyPosterUrl} autoPlay muted loop playsInline preload="none" aria-label="Rally car racing across a muddy track" onPlay={() => setVideoPlaying(true)} onPause={() => setVideoPlaying(false)} />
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
  );
}
