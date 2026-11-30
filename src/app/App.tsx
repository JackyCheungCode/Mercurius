import SiteHeader from './components/SiteHeader';
import RacingHero from './components/RacingHero';
import WheelProductCatalog from '../features/wheels/components/WheelProductCatalog';

export default function App() {
  return (
    <>
      <SiteHeader />
      <RacingHero />
      <WheelProductCatalog />
    </>
  );
}
