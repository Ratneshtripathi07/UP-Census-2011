import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import SeoRankings from './components/SeoRankings';
import DistrictGrid from './components/DistrictGrid';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import { HomeJsonLd } from './components/JsonLd';

export default function Home() {
  return (
    <>
      <HomeJsonLd />
      <main>
        <Hero />
        <StatsBar />
        <SeoRankings />
        <DistrictGrid />
        <FaqSection />
        <Footer />
      </main>
    </>
  );
}
