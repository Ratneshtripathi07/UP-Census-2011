import Link from 'next/link';
import { getTopDistricts } from '../../data/districts';
import styles from './SeoRankings.module.css';

export default function SeoRankings() {
  const topPopulation = getTopDistricts('population', 5, false);
  const topLiteracy = getTopDistricts('literacy', 5, false);
  const topSexRatio = getTopDistricts('sexRatio', 5, false);
  const topArea = getTopDistricts('area', 5, false);

  const categories = [
    {
      title: 'Top 5 by Population',
      icon: '👥',
      districts: topPopulation,
      format: (val) => `${(val / 100000).toFixed(2)} Lakh`,
    },
    {
      title: 'Highest Literacy Rates',
      icon: '🎓',
      districts: topLiteracy,
      format: (val) => `${val}%`,
    },
    {
      title: 'Highest Sex Ratio',
      icon: '⚖️',
      districts: topSexRatio,
      format: (val) => `${val} / 1000`,
    },
    {
      title: 'Largest by Area',
      icon: '📐',
      districts: topArea,
      format: (val) => `${val.toLocaleString('en-IN')} km²`,
    },
  ];

  const getRankClass = (idx) => {
    if (idx === 0) return styles.rankNumberTop1;
    if (idx === 1) return styles.rankNumberTop2;
    if (idx === 2) return styles.rankNumberTop3;
    return '';
  };

  return (
    <section className={styles.rankingsSection} id="rankings" aria-label="Uttar Pradesh District Rankings">
      <div className="container">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionBadge}>🏆 District Rankings</div>
          <h2 className={styles.sectionTitle}>
            UP Census 2011 <span className="gradient-text">Leaderboards</span>
          </h2>
          <p className={styles.sectionSubtitle}>
            Key demographic insights and statistical benchmarks across all 75 districts of Uttar Pradesh.
          </p>
        </div>

        <div className={styles.rankingsGrid}>
          {categories.map((cat, catIdx) => (
            <div className={styles.rankingCard} key={catIdx}>
              <div className={styles.cardHeader}>
                <span className={styles.cardIcon}>{cat.icon}</span>
                <h3 className={styles.cardTitle}>{cat.title}</h3>
              </div>
              <ul className={styles.rankList}>
                {cat.districts.map((d, i) => (
                  <li key={d.slug}>
                    <Link href={`/district/${d.slug}`} className={styles.rankItem}>
                      <div className={styles.rankLeft}>
                        <span className={`${styles.rankNumber} ${getRankClass(i)}`}>
                          #{i + 1}
                        </span>
                        <span className={styles.districtName}>{d.name}</span>
                      </div>
                      <span className={styles.rankValue}>
                        {cat.format(
                          catIdx === 0
                            ? d.census.population
                            : catIdx === 1
                            ? d.census.literacy
                            : catIdx === 2
                            ? d.census.sexRatio
                            : d.census.area
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
