'use client';

import { useState } from 'react';
import PdfViewerWrapper from './PdfViewerWrapper';
import styles from './DistrictPage.module.css';

export default function ResourcesSection({ district }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className={styles.aboutDistrictSection} style={{ marginTop: '3rem' }}>
       <h2 className={styles.censusSectionTitle}>
          <span className={styles.censusSectionIcon}>📚</span>
          Resources
       </h2>
       <div style={{ marginBottom: '2rem' }}>
         <button 
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            style={{
                background: 'rgba(255, 107, 0, 0.15)',
                color: 'var(--color-saffron-light)',
                border: '1px solid rgba(255, 107, 0, 0.25)',
                padding: '0.75rem 1.5rem',
                borderRadius: 'var(--radius-full)',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '0.95rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'all 0.2s',
                fontFamily: 'var(--font-body)'
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255, 107, 0, 0.25)' }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255, 107, 0, 0.15)' }}
         >
           {isOpen ? "🔽 Hide District Census Handbook PDF" : "📄 View District Census Handbook PDF"}
         </button>
       </div>
       {isOpen && (
          <PdfViewerWrapper
            pdfPath={district.hasPdf ? district.pdfPath : null}
            districtName={district.name}
          />
       )}
    </section>
  )
}
