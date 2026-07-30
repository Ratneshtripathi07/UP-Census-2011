import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import DistrictGrid from './components/DistrictGrid';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <StatsBar />
      <DistrictGrid />
      <Footer />
    </main>
  );
}
