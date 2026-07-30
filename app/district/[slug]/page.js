import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getDistrictBySlug, getAllSlugs } from '../../../data/districts';
import Footer from '../../components/Footer';
import ResourcesSection from '../../components/ResourcesSection';
import styles from '../../components/DistrictPage.module.css';

// Generate static params for all districts
export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

// Dynamic metadata per district
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const district = getDistrictBySlug(slug);
  if (!district) return { title: 'District Not Found' };

  return {
    title: `${district.name} — Census 2011 Data`,
    description: district.description || `Explore Census 2011 data for ${district.name} district, Uttar Pradesh. Population, demographics, and literacy rates.`,
    openGraph: {
      title: `${district.name} District — UP Census 2011 Data`,
      description: district.description || `Explore complete Census 2011 data, demographics, and statistics for ${district.name} district, Uttar Pradesh.`,
      url: `https://up-census-2011.vercel.app/district/${slug}`,
      images: district.image ? [{ url: district.image, width: 1200, height: 630, alt: district.name }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${district.name} District — UP Census 2011 Data`,
      description: `Explore complete Census 2011 data for ${district.name} district.`,
      images: district.image ? [district.image] : [],
    }
  };
}

function formatPopulation(num) {
  if (!num) return '—';
  return num.toLocaleString('en-IN');
}

export default async function DistrictPage({ params }) {
  const { slug } = await params;
  const district = getDistrictBySlug(slug);

  if (!district) {
    notFound();
  }

  // Coming Soon state
  if (district.status !== 'active') {
    return (
      <main>
        <div className={styles.comingSoonPage}>
          <div className={styles.comingSoonEmoji}>🏗️</div>
          <h1 className={styles.comingSoonTitle}>
            {district.name}
          </h1>
          <p className={styles.comingSoonText}>
            Census 2011 data for {district.name} district is being compiled and will be available soon.
            Stay tuned!
          </p>
          <Link href="/" className={styles.backButton}>
            ← Back to All Districts
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const { census } = district;
  const defaultImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg/1920px-Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg';

  return (
    <main>
      {/* Hero Banner */}
      <section className={styles.districtHero}>
        <div className={styles.districtHeroBg}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={district.image || defaultImage}
            alt={district.name}
            className={styles.districtHeroBgImage}
            referrerPolicy="no-referrer"
          />
        </div>
        <div className={styles.districtHeroContent}>
          <Link href="/" className={styles.backLink}>
            ← Back to All Districts
          </Link>
          <h1 className={styles.districtName}>{district.name}</h1>
          <div className={styles.districtMeta}>
            <div className={styles.metaItem}>
              <span className={styles.metaIcon}>📍</span>
              {district.division} Division
            </div>
            {census && (
              <>
                <div className={styles.metaItem}>
                  <span className={styles.metaIcon}>📐</span>
                  {formatPopulation(census.area)} sq km
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaIcon}>👥</span>
                  Pop. {formatPopulation(census.population)}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Census Stats */}
      {census && (
        <div className="container">
          <section className={styles.censusSection}>
            <h2 className={styles.censusSectionTitle}>
              <span className={styles.censusSectionIcon}>📊</span>
              Census 2011 at a Glance
            </h2>

            <div className={styles.censusGrid}>
              <div className={styles.censusCard}>
                <div className={styles.censusCardIcon}>👥</div>
                <div className={styles.censusCardValue}>{formatPopulation(census.population)}</div>
                <div className={styles.censusCardLabel}>Total Population</div>
              </div>
              <div className={styles.censusCard}>
                <div className={styles.censusCardIcon}>📖</div>
                <div className={styles.censusCardValue}>{census.literacy}%</div>
                <div className={styles.censusCardLabel}>Literacy Rate</div>
              </div>
              <div className={styles.censusCard}>
                <div className={styles.censusCardIcon}>⚖️</div>
                <div className={styles.censusCardValue}>{census.sexRatio}</div>
                <div className={styles.censusCardLabel}>Sex Ratio</div>
              </div>
              <div className={styles.censusCard}>
                <div className={styles.censusCardIcon}>🏘️</div>
                <div className={styles.censusCardValue}>{formatPopulation(census.density)}</div>
                <div className={styles.censusCardLabel}>Density /sq km</div>
              </div>
              <div className={styles.censusCard}>
                <div className={styles.censusCardIcon}>📈</div>
                <div className={styles.censusCardValue}>{census.decadalGrowth}%</div>
                <div className={styles.censusCardLabel}>Decadal Growth</div>
              </div>
              <div className={styles.censusCard}>
                <div className={styles.censusCardIcon}>🏙️</div>
                <div className={styles.censusCardValue}>{census.urbanPopulation}%</div>
                <div className={styles.censusCardLabel}>Urban Population</div>
              </div>
            </div>

            {/* Detailed demographics */}
            <h2 className={styles.censusSectionTitle}>
              <span className={styles.censusSectionIcon}>📋</span>
              Detailed Demographics
            </h2>

            <div className={styles.demographicsGrid}>
              <div className={styles.demoCard}>
                <div className={styles.demoCardTitle}>Population Breakdown</div>
                <div className={styles.demoRow}>
                  <span className={styles.demoLabel}>Male Population</span>
                  <span className={styles.demoValue}>{formatPopulation(census.male)}</span>
                </div>
                <div className={styles.demoRow}>
                  <span className={styles.demoLabel}>Female Population</span>
                  <span className={styles.demoValue}>{formatPopulation(census.female)}</span>
                </div>
                <div className={styles.demoRow}>
                  <span className={styles.demoLabel}>Sex Ratio</span>
                  <span className={styles.demoValue}>{census.sexRatio} per 1000</span>
                </div>
                <div className={styles.demoRow}>
                  <span className={styles.demoLabel}>Child Sex Ratio (0-6)</span>
                  <span className={styles.demoValue}>{census.childSexRatio} per 1000</span>
                </div>
              </div>

              <div className={styles.demoCard}>
                <div className={styles.demoCardTitle}>Literacy</div>
                <div className={styles.demoRow}>
                  <span className={styles.demoLabel}>Overall Literacy</span>
                  <span className={styles.demoValue}>{census.literacy}%</span>
                </div>
                <div className={styles.demoRow}>
                  <span className={styles.demoLabel}>Male Literacy</span>
                  <span className={styles.demoValue}>{census.maleLiteracy}%</span>
                </div>
                <div className={styles.demoRow}>
                  <span className={styles.demoLabel}>Female Literacy</span>
                  <span className={styles.demoValue}>{census.femaleLiteracy}%</span>
                </div>
              </div>

              <div className={styles.demoCard}>
                <div className={styles.demoCardTitle}>Social Categories</div>
                <div className={styles.demoRow}>
                  <span className={styles.demoLabel}>Scheduled Castes</span>
                  <span className={styles.demoValue}>{census.sc}%</span>
                </div>
                <div className={styles.demoRow}>
                  <span className={styles.demoLabel}>Scheduled Tribes</span>
                  <span className={styles.demoValue}>{census.st}%</span>
                </div>
                <div className={styles.demoRow}>
                  <span className={styles.demoLabel}>Hindu</span>
                  <span className={styles.demoValue}>{census.hindu}%</span>
                </div>
                <div className={styles.demoRow}>
                  <span className={styles.demoLabel}>Muslim</span>
                  <span className={styles.demoValue}>{census.muslim}%</span>
                </div>
              </div>
            </div>
          </section>

          {/* About the district */}
          {district.about && (
            <section className={styles.aboutDistrictSection}>
              <div className={styles.aboutDistrictCard}>
                <h2 className={styles.aboutDistrictTitle}>
                  <span>📍</span>
                  About {district.name}
                </h2>
                <p className={styles.aboutDistrictText}>
                  {district.description}
                </p>
                <br />
                <p className={styles.aboutDistrictText}>
                  {district.about}
                </p>
              </div>
            </section>
          )}

          {/* Resources / PDF Viewer */}
          <ResourcesSection district={district} />
        </div>
      )}

      <Footer />
    </main>
  );
}
