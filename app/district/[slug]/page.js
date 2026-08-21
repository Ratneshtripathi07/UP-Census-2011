import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  getDistrictBySlug,
  getAllSlugs,
  getDistrictRank,
  getRelatedDistricts,
  stateData,
} from '../../../data/districts';
import { getDistrictKeywords, siteConfig } from '../../../data/seoKeywords';
import Footer from '../../components/Footer';
import ResourcesSection from '../../components/ResourcesSection';
import FaqSection from '../../components/FaqSection';
import { DistrictJsonLd } from '../../components/JsonLd';
import styles from '../../components/DistrictPage.module.css';

// Generate static params for all 75 districts for instant pre-rendering
export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

// Dynamic high-ranking metadata per district
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const district = getDistrictBySlug(slug);
  if (!district) return { title: 'District Not Found | UP Census 2011' };

  const { census } = district;
  const baseUrl = siteConfig.url.replace(/\/$/, '');
  const canonicalUrl = `${baseUrl}/district/${slug}`;
  const keywords = getDistrictKeywords(district.name, district.division);

  const title = `${district.name} Census 2011: Population, Literacy Rate, Sex Ratio & Demographics`;
  const description = census
    ? `Official Census 2011 statistics for ${district.name} district, ${district.division} division, UP. Population: ${census.population.toLocaleString('en-IN')}, Literacy Rate: ${census.literacy}%, Sex Ratio: ${census.sexRatio}, Area: ${census.area.toLocaleString('en-IN')} sq km. Detailed demographics & District Census Handbook.`
    : `Explore complete Census 2011 data, demographics, and statistics for ${district.name} district, Uttar Pradesh.`;

  const ogImage = district.image || 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg/1200px-Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg';

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: 'en_IN',
      type: 'article',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${district.name} district Census 2011 Uttar Pradesh`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

function formatNumber(num) {
  if (!num && num !== 0) return '—';
  return num.toLocaleString('en-IN');
}

export default async function DistrictPage({ params }) {
  const { slug } = await params;
  const district = getDistrictBySlug(slug);

  if (!district) {
    notFound();
  }

  const { census } = district;
  const rankPop = getDistrictRank(slug, 'population', false);
  const rankLit = getDistrictRank(slug, 'literacy', false);
  const rankSex = getDistrictRank(slug, 'sexRatio', false);
  const rankDensity = getDistrictRank(slug, 'density', false);

  const relatedDistricts = getRelatedDistricts(district.division, slug);
  const defaultImage =
    'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg/1920px-Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg';

  // Dynamic District FAQs
  const districtFaqs = census
    ? [
        {
          q: `What is the total population of ${district.name} district according to Census 2011?`,
          a: `As per Census 2011, the total population of ${district.name} is ${formatNumber(census.population)} (Male: ${formatNumber(census.male)}, Female: ${formatNumber(census.female)}). ${district.name} ranks #${rankPop} in total population among all 75 districts in Uttar Pradesh.`,
        },
        {
          q: `What is the literacy rate in ${district.name} district?`,
          a: `The overall literacy rate of ${district.name} is ${census.literacy}%, with male literacy at ${census.maleLiteracy}% and female literacy at ${census.femaleLiteracy}%. It ranks #${rankLit} in literacy in Uttar Pradesh.`,
        },
        {
          q: `What is the sex ratio and child sex ratio of ${district.name}?`,
          a: `The sex ratio of ${district.name} is ${census.sexRatio} females per 1000 males, while the child sex ratio (0-6 years) is ${census.childSexRatio} girls per 1000 boys.`,
        },
        {
          q: `What is the population density and geographical area of ${district.name}?`,
          a: `${district.name} spans a geographical area of ${formatNumber(census.area)} sq km with a population density of ${formatNumber(census.density)} persons per sq km.`,
        },
        {
          q: `Which administrative division and headquarters represent ${district.name}?`,
          a: `${district.name} is located in the ${district.division} division of Uttar Pradesh, with its administrative headquarters based at ${district.headquarters || district.name}.`,
        },
      ]
    : [];

  return (
    <>
      <DistrictJsonLd
        district={district}
        rankPop={rankPop}
        rankLit={rankLit}
        rankSex={rankSex}
      />

      <main>
        {/* Hero Banner */}
        <section className={styles.districtHero}>
          <div className={styles.districtHeroBg}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={district.image || defaultImage}
              alt={`${district.name} district landscape - UP Census 2011`}
              className={styles.districtHeroBgImage}
              referrerPolicy="no-referrer"
            />
          </div>

          <div className={styles.districtHeroContent}>
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/#districts">Districts</Link>
              <span>/</span>
              <span className={styles.breadcrumbCurrent}>{district.name}</span>
            </nav>

            <h1 className={styles.districtName}>{district.name}</h1>

            <div className={styles.districtMeta}>
              <div className={styles.metaItem}>
                <span className={styles.metaIcon}>📍</span>
                {district.division} Division
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaIcon}>🏛️</span>
                HQ: {district.headquarters || district.name}
              </div>
              {census && (
                <>
                  <div className={styles.metaItem}>
                    <span className={styles.metaIcon}>📐</span>
                    {formatNumber(census.area)} sq km
                  </div>
                  <div className={styles.metaItem}>
                    <span className={styles.metaIcon}>👥</span>
                    Pop. {formatNumber(census.population)}
                  </div>
                </>
              )}
            </div>

            {/* State Rank Badges */}
            {census && (
              <div className={styles.rankBadges}>
                <div className={`${styles.rankBadge} ${rankPop <= 5 ? styles.rankBadgeGold : ''}`}>
                  👥 #{rankPop} in UP Population
                </div>
                <div className={`${styles.rankBadge} ${rankLit <= 5 ? styles.rankBadgeGold : ''}`}>
                  🎓 #{rankLit} in UP Literacy
                </div>
                <div className={`${styles.rankBadge} ${rankSex <= 5 ? styles.rankBadgeGold : ''}`}>
                  ⚖️ #{rankSex} in UP Sex Ratio
                </div>
                <div className={styles.rankBadge}>
                  🏙️ #{rankDensity} in Density
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Census Statistics */}
        {census && (
          <div className="container">
            <section className={styles.censusSection}>
              <h2 className={styles.censusSectionTitle}>
                <span className={styles.censusSectionIcon}>📊</span>
                {district.name} Census 2011 at a Glance
              </h2>

              <div className={styles.censusGrid}>
                <div className={styles.censusCard}>
                  <div className={styles.censusCardIcon}>👥</div>
                  <div className={styles.censusCardValue}>{formatNumber(census.population)}</div>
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
                  <div className={styles.censusCardLabel}>Sex Ratio (/1000)</div>
                </div>
                <div className={styles.censusCard}>
                  <div className={styles.censusCardIcon}>🏘️</div>
                  <div className={styles.censusCardValue}>{formatNumber(census.density)}</div>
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

              {/* State Average Comparison Matrix */}
              <div className={styles.comparisonSection}>
                <div className={styles.comparisonCard}>
                  <h3 className={styles.aboutDistrictTitle}>
                    <span>📈</span>
                    {district.name} vs Uttar Pradesh State Average
                  </h3>
                  <table className={styles.comparisonTable}>
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>{district.name}</th>
                        <th>UP State Avg</th>
                        <th>Difference</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Literacy Rate</strong></td>
                        <td>{census.literacy}%</td>
                        <td>{stateData.literacy}%</td>
                        <td className={census.literacy >= stateData.literacy ? styles.diffPositive : styles.diffNegative}>
                          {census.literacy >= stateData.literacy ? '+' : ''}
                          {(census.literacy - stateData.literacy).toFixed(2)}%
                        </td>
                      </tr>
                      <tr>
                        <td><strong>Sex Ratio (per 1000)</strong></td>
                        <td>{census.sexRatio}</td>
                        <td>{stateData.sexRatio}</td>
                        <td className={census.sexRatio >= stateData.sexRatio ? styles.diffPositive : styles.diffNegative}>
                          {census.sexRatio >= stateData.sexRatio ? '+' : ''}
                          {census.sexRatio - stateData.sexRatio}
                        </td>
                      </tr>
                      <tr>
                        <td><strong>Male Literacy</strong></td>
                        <td>{census.maleLiteracy}%</td>
                        <td>{stateData.maleLiteracy}%</td>
                        <td className={census.maleLiteracy >= stateData.maleLiteracy ? styles.diffPositive : styles.diffNegative}>
                          {census.maleLiteracy >= stateData.maleLiteracy ? '+' : ''}
                          {(census.maleLiteracy - stateData.maleLiteracy).toFixed(2)}%
                        </td>
                      </tr>
                      <tr>
                        <td><strong>Female Literacy</strong></td>
                        <td>{census.femaleLiteracy}%</td>
                        <td>{stateData.femaleLiteracy}%</td>
                        <td className={census.femaleLiteracy >= stateData.femaleLiteracy ? styles.diffPositive : styles.diffNegative}>
                          {census.femaleLiteracy >= stateData.femaleLiteracy ? '+' : ''}
                          {(census.femaleLiteracy - stateData.femaleLiteracy).toFixed(2)}%
                        </td>
                      </tr>
                      <tr>
                        <td><strong>Population Share of UP</strong></td>
                        <td colSpan="3">
                          <strong>{((census.population / stateData.population) * 100).toFixed(2)}%</strong> of Uttar Pradesh&apos;s total population
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Detailed Demographics */}
              <h2 className={styles.censusSectionTitle}>
                <span className={styles.censusSectionIcon}>📋</span>
                Detailed Demographics &amp; Social Composition
              </h2>

              <div className={styles.demographicsGrid}>
                <div className={styles.demoCard}>
                  <div className={styles.demoCardTitle}>Population Breakdown</div>
                  <div className={styles.demoRow}>
                    <span className={styles.demoLabel}>Male Population</span>
                    <span className={styles.demoValue}>{formatNumber(census.male)}</span>
                  </div>
                  <div className={styles.demoRow}>
                    <span className={styles.demoLabel}>Female Population</span>
                    <span className={styles.demoValue}>{formatNumber(census.female)}</span>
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
                  <div className={styles.demoCardTitle}>Literacy Metrics</div>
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
                  <div className={styles.demoCardTitle}>Social &amp; Religious Profile</div>
                  <div className={styles.demoRow}>
                    <span className={styles.demoLabel}>Scheduled Castes (SC)</span>
                    <span className={styles.demoValue}>{census.sc}%</span>
                  </div>
                  <div className={styles.demoRow}>
                    <span className={styles.demoLabel}>Scheduled Tribes (ST)</span>
                    <span className={styles.demoValue}>{census.st}%</span>
                  </div>
                  <div className={styles.demoRow}>
                    <span className={styles.demoLabel}>Hindu Population</span>
                    <span className={styles.demoValue}>{census.hindu}%</span>
                  </div>
                  <div className={styles.demoRow}>
                    <span className={styles.demoLabel}>Muslim Population</span>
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
                    About {district.name} District
                  </h2>
                  <p className={styles.aboutDistrictText}>{district.description}</p>
                  <br />
                  <p className={styles.aboutDistrictText}>{district.about}</p>
                </div>
              </section>
            )}

            {/* Resources / PDF Viewer */}
            <ResourcesSection district={district} />

            {/* Related Districts in Division */}
            {relatedDistricts.length > 0 && (
              <section className={styles.relatedSection}>
                <h2 className={styles.censusSectionTitle}>
                  <span>🗺️</span>
                  Other Districts in {district.division} Division
                </h2>
                <div className={styles.relatedGrid}>
                  {relatedDistricts.map((rd) => (
                    <Link
                      key={rd.slug}
                      href={`/district/${rd.slug}`}
                      className={styles.relatedCard}
                    >
                      <div className={styles.relatedName}>{rd.name}</div>
                      {rd.census && (
                        <div className={styles.relatedMeta}>
                          Pop: {(rd.census.population / 100000).toFixed(1)}L | Lit: {rd.census.literacy}%
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Frequently Asked Questions */}
            {districtFaqs.length > 0 && (
              <FaqSection
                faqs={districtFaqs}
                title={`${district.name} District Census FAQs`}
              />
            )}
          </div>
        )}

        <Footer />
      </main>
    </>
  );
}
