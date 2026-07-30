import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.heroBg}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://en.wikipedia.org/wiki/Special:FilePath/Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg"
          alt="Varanasi Ghats along the Ganges"
          className={styles.heroBgImage}
          referrerPolicy="no-referrer"
        />
      </div>

      <div className={styles.heroContent}>
        <div className={styles.heroEyebrow}>
          <span className={styles.heroEyebrowDot}></span>
          Census of India 2011
        </div>

        <h1 className={styles.heroTitle}>
          <span className={styles.heroTitleAccent}>Uttar Pradesh</span>
          <br />
          Facts, Figures &amp; Analysis
        </h1>

        <p className={styles.heroSubtitle}>
          Explore the complete Census 2011 data for all 75 districts of India&apos;s most populous state.
          Dive into population statistics, literacy rates, demographics, and official District Census Handbooks.
        </p>

        <a href="#districts" className={styles.heroCta}>
          Explore Districts
          <span className={styles.heroCtaArrow}>→</span>
        </a>
      </div>

      <div className={styles.heroScroll}>
        <span>Scroll</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
}
