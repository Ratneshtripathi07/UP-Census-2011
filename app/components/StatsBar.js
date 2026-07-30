'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './StatsBar.module.css';

function AnimatedCounter({ end, suffix = '', prefix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = performance.now();
          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // easeOutExpo
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setCount(Math.floor(eased * end));
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString('en-IN')}{suffix}
    </span>
  );
}

const stats = [
  { icon: '👥', value: 199812341, label: 'Total Population', suffix: '' },
  { icon: '📊', value: 69.72, label: 'Literacy Rate', suffix: '%' },
  { icon: '🗺️', value: 75, label: 'Districts', suffix: '' },
  { icon: '📐', value: 240928, label: 'Area (sq km)', suffix: '' },
  { icon: '⚖️', value: 908, label: 'Sex Ratio (per 1000)', suffix: '' },
];

export default function StatsBar() {
  return (
    <section className={styles.statsSection} id="stats">
      <div className="container">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>
            📈 State Overview
          </div>
          <h2 className={styles.sectionTitle}>
            India&apos;s Most Populous State
          </h2>
          <p className={styles.sectionSubtitle}>
            Uttar Pradesh accounts for over 16% of India&apos;s population, making it larger than
            most countries in the world.
          </p>
        </div>

        <div className={styles.statsGrid}>
          {stats.map((stat, i) => (
            <div className={styles.statCard} key={i}>
              <span className={styles.statIcon}>{stat.icon}</span>
              <div className={styles.statValue}>
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  duration={2500}
                />
              </div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* About UP Section */}
      <div className="container">
        <div className={`${styles.aboutSection}`}>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutImage}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://en.wikipedia.org/wiki/Special:FilePath/Taj-Mahal.jpg"
                alt="Taj Mahal, Agra, Uttar Pradesh"
                referrerPolicy="no-referrer"
              />
              <div className={styles.aboutImageOverlay}></div>
            </div>

            <div className={styles.aboutContent}>
              <h2>
                The Heartland of <span className="gradient-text">India</span>
              </h2>
              <p>
                Uttar Pradesh, meaning &ldquo;Northern Province&rdquo;, is the cradle of Indian civilization.
                Home to the Taj Mahal, the holy city of Varanasi, the birthplace of Lord Rama in Ayodhya,
                and the ancient seat of learning at Nalanda — UP&apos;s cultural heritage spans millennia.
              </p>
              <p>
                With a GDP larger than many nations and a population exceeding 200 million, Uttar Pradesh
                plays a decisive role in India&apos;s democratic process, economic growth, and cultural identity.
              </p>
              <div className={styles.aboutHighlights}>
                <div className={styles.highlight}>
                  <span>🏛️</span> Largest state by population
                </div>
                <div className={styles.highlight}>
                  <span>🕌</span> 3 UNESCO World Heritage Sites
                </div>
                <div className={styles.highlight}>
                  <span>🌾</span> Top agricultural producer
                </div>
                <div className={styles.highlight}>
                  <span>🗳️</span> 80 Lok Sabha seats
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
