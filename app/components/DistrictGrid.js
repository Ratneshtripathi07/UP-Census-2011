'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { getAllDistricts } from '../../data/districts';
import styles from './DistrictGrid.module.css';

export default function DistrictGrid() {
  const allDistricts = getAllDistricts();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDivision, setSelectedDivision] = useState('ALL');
  const [sortBy, setSortBy] = useState('name-asc');

  // Extract unique divisions
  const divisions = useMemo(() => {
    const set = new Set(allDistricts.map((d) => d.division));
    return Array.from(set).sort();
  }, [allDistricts]);

  // Featured districts list
  const featuredSlugs = [
    'allahabad',
    'lucknow',
    'varanasi',
    'gautam-buddha-nagar',
    'kanpur-nagar',
    'agra',
    'gorakhpur',
    'jaunpur',
  ];
  const featuredDistricts = allDistricts.filter((d) => featuredSlugs.includes(d.slug));

  // Filter and sort
  const filteredDistricts = useMemo(() => {
    return allDistricts
      .filter((d) => {
        const matchesSearch =
          d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.division.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (d.headquarters && d.headquarters.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesDivision =
          selectedDivision === 'ALL' || d.division.toLowerCase() === selectedDivision.toLowerCase();
        return matchesSearch && matchesDivision;
      })
      .sort((a, b) => {
        if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
        if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
        if (sortBy === 'pop-desc') return (b.census?.population || 0) - (a.census?.population || 0);
        if (sortBy === 'pop-asc') return (a.census?.population || 0) - (b.census?.population || 0);
        if (sortBy === 'lit-desc') return (b.census?.literacy || 0) - (a.census?.literacy || 0);
        if (sortBy === 'sex-desc') return (b.census?.sexRatio || 0) - (a.census?.sexRatio || 0);
        if (sortBy === 'density-desc') return (b.census?.density || 0) - (a.census?.density || 0);
        return 0;
      });
  }, [allDistricts, searchTerm, selectedDivision, sortBy]);

  return (
    <section id="districts" className={styles.districtSection} aria-label="Uttar Pradesh Districts Directory">
      <div className="container">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>🗺️ District Directory</div>
          <h2 className={styles.sectionTitle}>
            All 75 Districts of <span className="gradient-text">Uttar Pradesh</span>
          </h2>
          <p className={styles.sectionSubtitle}>
            Search, filter, and explore official Census 2011 statistics, demographics, population ranks, and District Census Handbooks (DCHB).
          </p>
        </div>

        {/* Search, Filter & Sort Controls */}
        <div className={styles.controlsCard}>
          <div className={styles.searchRow}>
            <div className={styles.searchInputWrapper}>
              <span className={styles.searchIcon}>🔍</span>
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Search by district name, headquarters or division..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search districts"
              />
            </div>

            <select
              className={styles.filterSelect}
              value={selectedDivision}
              onChange={(e) => setSelectedDivision(e.target.value)}
              aria-label="Filter by Division"
            >
              <option value="ALL">All 18 Divisions</option>
              {divisions.map((div) => (
                <option key={div} value={div}>
                  {div} Division
                </option>
              ))}
            </select>

            <select
              className={styles.filterSelect}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort districts by"
            >
              <option value="name-asc">Sort: Name (A to Z)</option>
              <option value="pop-desc">Sort: Highest Population</option>
              <option value="lit-desc">Sort: Highest Literacy Rate</option>
              <option value="sex-desc">Sort: Highest Sex Ratio</option>
              <option value="density-desc">Sort: Highest Density</option>
            </select>
          </div>

          <div className={styles.resultsCount}>
            Showing <strong>{filteredDistricts.length}</strong> of {allDistricts.length} districts in Uttar Pradesh
          </div>
        </div>

        {/* Featured Districts when no search filter active */}
        {!searchTerm && selectedDivision === 'ALL' && (
          <>
            <div className={styles.featuredHeader}>
              <h3 className={styles.featuredTitle}>⭐ Key Featured Districts</h3>
            </div>

            <div className={styles.featuredGrid}>
              {featuredDistricts.map((district) => (
                <Link
                  key={district.slug}
                  href={`/district/${district.slug}`}
                  className={styles.featuredCard}
                >
                  <div className={styles.featuredCardImage}>
                    {district.image ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={district.image}
                        alt={`${district.name} district UP Census 2011`}
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className={styles.placeholderImage}>
                        {district.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className={styles.featuredCardBody}>
                    <div className={styles.cardHead}>
                      <span className={styles.districtName}>{district.name}</span>
                    </div>
                    <span className={styles.divisionName}>{district.division} Division</span>

                    {district.census && (
                      <div className={styles.statRow}>
                        <div className={styles.statItem}>
                          <span className={styles.statLabel}>Population</span>
                          <span className={styles.statValue}>
                            {(district.census.population / 100000).toFixed(1)}L
                          </span>
                        </div>
                        <div className={styles.statItem}>
                          <span className={styles.statLabel}>Literacy</span>
                          <span className={styles.statValue}>{district.census.literacy}%</span>
                        </div>
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* All 75 Districts Grid */}
        <div className={styles.featuredHeader} style={{ marginTop: '2rem' }}>
          <h3 className={styles.featuredTitle}>
            {searchTerm || selectedDivision !== 'ALL'
              ? 'Matching Districts'
              : 'Complete Directory of 75 Districts'}
          </h3>
        </div>

        <div className={styles.allDistrictsGrid}>
          {filteredDistricts.map((district) => (
            <Link
              key={district.slug}
              href={`/district/${district.slug}`}
              className={styles.districtCompactCard}
            >
              <div className={styles.compactName}>{district.name}</div>
              <div className={styles.compactDivision}>{district.division} Div.</div>
              {district.census && (
                <div className={styles.compactMeta}>
                  <span>👥 {(district.census.population / 100000).toFixed(1)}L</span>
                  <span>📖 {district.census.literacy}%</span>
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
