'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAllDistricts, getActiveDistricts } from '../../data/districts';
import styles from './DistrictGrid.module.css';

export default function DistrictGrid() {
  const router = useRouter();
  const districts = getAllDistricts();
  
  // Custom ordered list of featured districts as requested
  const featuredSlugs = [
    'lucknow', 'varanasi', 'bahraich', 'allahabad', 'shravasti', 
    'agra', 'kanpur-nagar', 'mathura', 'gautam-buddha-nagar'
  ];
  const featuredDistricts = featuredSlugs.map(slug => districts.find(d => d.slug === slug)).filter(Boolean);
  
  // For the dropdown (alphabetical or standard order)
  const activeDistricts = getActiveDistricts();
  const comingSoonDistricts = districts.filter(d => d.status !== 'active');

  const handleSelect = (e) => {
    const slug = e.target.value;
    if (slug) {
      router.push(`/district/${slug}`);
    }
  };

  return (
    <section id="districts" className={styles.districtSection}>
      <div className="container">
        
        <div className={styles.sectionHeader}>
          <h2 className="heading-secondary">Select a District</h2>
          <p className={styles.sectionDesc}>
            Choose a district from the dropdown to explore its Census 2011 data, 
            demographics, and official handbook.
          </p>
        </div>

        {/* Dropdown Selector */}
        <div className={styles.selectorWrapper}>
          <div className={styles.selectContainer}>
            <div className={styles.selectIcon}>📍</div>
            <select 
              className={styles.dropdown} 
              onChange={handleSelect}
              defaultValue=""
              aria-label="Select a district"
              id="district-select"
            >
              <option value="">— Choose a District —</option>
              <optgroup label="Data Available">
                {activeDistricts.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name} — {d.division} Division {d.hasPdf ? '📄' : ''}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Coming Soon">
                {comingSoonDistricts.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name} (Coming Soon)
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
        </div>

        <div className={styles.sectionLabelWrapper}>
          <div className={styles.sectionLabel}>
            <span className={styles.sectionLabelIcon}>⭐</span>
            FEATURED DISTRICTS
          </div>
        </div>

        {/* Featured Districts Grid */}
        <div className={styles.featuredGrid}>
          {featuredDistricts.map((district) => (
            <a 
              key={district.slug}
              href={`/district/${district.slug}`}
              className={styles.featuredCard}
              onClick={(e) => {
                e.preventDefault();
                router.push(`/district/${district.slug}`);
              }}
            >
              <div className={styles.featuredCardImage}>
                {district.image ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img 
                    src={district.image} 
                    alt={district.name} 
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className={styles.placeholderImage}>
                    {district.name.charAt(0)}
                  </div>
                )}
              </div>
              <div className={styles.featuredCardContent}>
                <div className={styles.featuredCardName}>{district.name}</div>
                <div className={styles.featuredCardDivision}>{district.division} Division</div>
                <div className={styles.featuredCardBadges}>
                  {district.status === 'active' ? (
                    <span className={`${styles.cardBadge} ${styles.badgeActive}`}>
                      ● Census Data
                    </span>
                  ) : (
                    <span className={`${styles.cardBadge} ${styles.badgeComingSoon}`}>
                      Coming Soon
                    </span>
                  )}
                  {district.hasPdf && (
                    <span className={`${styles.cardBadge} ${styles.badgePdf}`}>
                       PDF
                    </span>
                  )}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
