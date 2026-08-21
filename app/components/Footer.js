import Link from 'next/link';
import AdBanner from './AdBanner';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <>
      <AdBanner />
      <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <div className={styles.footerLogo}>
              UP <span className={styles.footerLogoAccent}>Census 2011</span>
            </div>
            <p className={styles.footerDesc}>
              An open platform presenting Census 2011 data for all 75 districts of
              Uttar Pradesh. Explore population statistics, literacy rates, demographics,
              and official District Census Handbooks.
            </p>
          </div>

          <div className={styles.footerLinks}>
            <div className={styles.footerLinkGroup}>
              <h4>Featured Districts</h4>
              <ul>
                <li><Link href="/district/bahraich">Bahraich</Link></li>
                <li><Link href="/district/shravasti">Shravasti</Link></li>
                <li><Link href="/district/lucknow">Lucknow</Link></li>
                <li><Link href="/district/varanasi">Varanasi</Link></li>
                <li><Link href="/district/allahabad">Allahabad</Link></li>
              </ul>
            </div>

            <div className={styles.footerLinkGroup}>
              <h4>Resources</h4>
              <ul>
                <li><a href="https://censusindia.gov.in/" target="_blank" rel="noopener noreferrer">Census of India</a></li>
                <li><a href="https://up.gov.in/" target="_blank" rel="noopener noreferrer">UP Government</a></li>
                <li><a href="#stats">UP Statistics</a></li>
                <li><a href="#districts">All Districts</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.footerCopyright}>
            © {new Date().getFullYear()} UP Census 2011. Built for educational and research purposes.
          </p>
          <p className={styles.footerSource}>
            Data Source:{' '}
            <a href="https://censusindia.gov.in/" target="_blank" rel="noopener noreferrer">
              Office of the Registrar General &amp; Census Commissioner, India
            </a>
          </p>
        </div>
      </div>
    </footer>
    </>
  );
}
