import RacingHero from './components/RacingHero';
import SiteLayout from './components/SiteLayout';
import WheelProductCatalog from '../features/wheels/components/WheelProductCatalog';

export default function App() {
  return (
    <SiteLayout>
      <RacingHero />
      <WheelProductCatalog />
    </SiteLayout>
  );
}
