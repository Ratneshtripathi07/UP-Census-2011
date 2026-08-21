'use client';

import { useEffect, useRef } from 'react';
import styles from './AdBanner.module.css';

export default function AdBanner({
  adSlot = '6175774490',
  adClient = 'ca-pub-7473153533394813',
  adFormat = 'auto',
  fullWidthResponsive = 'true',
}) {
  const isPushed = useRef(false);

  useEffect(() => {
    // Ensure ad is pushed only once per component mount
    if (!isPushed.current && typeof window !== 'undefined') {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        isPushed.current = true;
      } catch (err) {
        console.debug('AdSense notice:', err);
      }
    }
  }, []);

  return (
    <aside aria-label="Advertisement" className={styles.adWrapper}>
      <div className="container">
        <div className={styles.adCard}>
          <div className={styles.adLabel}>Advertisement</div>
          <div className={styles.adContainer}>
            <ins
              className="adsbygoogle"
              style={{ display: 'block' }}
              data-ad-client={adClient}
              data-ad-slot={adSlot}
              data-ad-format={adFormat}
              data-full-width-responsive={fullWidthResponsive}
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
