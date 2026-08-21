'use client';

import { useState } from 'react';
import styles from './FaqSection.module.css';

const defaultFaqs = [
  {
    q: 'What was the total population of Uttar Pradesh according to Census 2011?',
    a: 'As per the official 2011 Census of India, the total population of Uttar Pradesh stood at 199,812,341 (approx. 19.98 Crore). Uttar Pradesh was the most populated state in India, accounting for 16.51% of the total country population.',
  },
  {
    q: 'Which district in Uttar Pradesh had the highest literacy rate in 2011?',
    a: 'Gautam Buddha Nagar (Noida/Greater Noida) had the highest overall literacy rate in Uttar Pradesh at 80.12%, with male literacy at 88.06% and female literacy at 70.82%. Kanpur Nagar (79.65%) and Auraiya (78.95%) ranked second and third respectively.',
  },
  {
    q: 'Which district recorded the lowest literacy rate in UP Census 2011?',
    a: 'Shravasti district recorded the lowest literacy rate in Uttar Pradesh at 46.74%, with female literacy at just 34.78%. Bahraich (49.36%) and Balrampur (49.51%) also had literacy rates below 50%.',
  },
  {
    q: 'Which district in Uttar Pradesh had the highest sex ratio?',
    a: 'Jaunpur district recorded the highest sex ratio in Uttar Pradesh with 1024 females per 1000 males, followed by Azamgarh with 1019 females and Deoria with 1017 females per 1000 males.',
  },
  {
    q: 'Which is the largest and smallest district in UP by geographical area?',
    a: 'Lakhimpur Kheri is the largest district in Uttar Pradesh with an area of 7,680 sq km, followed by Sonbhadra (6,905 sq km). Bhadohi (Sant Ravidas Nagar) is the smallest district with an area of only 1,015 sq km, followed by Hapur (1,124 sq km).',
  },
  {
    q: 'Which district has the highest population density in Uttar Pradesh?',
    a: 'Ghaziabad has the highest population density in Uttar Pradesh with 3,971 people per sq km, followed by Varanasi with 2,395 people per sq km. Lalitpur has the lowest density with 242 people per sq km.',
  },
];

export default function FaqSection({ faqs = defaultFaqs, title = "Frequently Asked Questions" }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className={styles.faqSection} id="faqs" aria-label="Frequently Asked Questions">
      <div className="container">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionBadge}>💡 Census 2011 FAQs</div>
          <h2 className={styles.sectionTitle}>
            {title}
          </h2>
          <p className={styles.sectionSubtitle}>
            Frequently searched questions and official statistics about Uttar Pradesh Census 2011 for researchers and competitive exams.
          </p>
        </div>

        <div className={styles.faqContainer}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div className={styles.faqItem} key={index}>
                <button
                  className={styles.faqQuestion}
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  <span className={`${styles.faqIcon} ${isOpen ? styles.faqIconActive : ''}`}>
                    ▼
                  </span>
                </button>
                {isOpen && (
                  <div className={styles.faqAnswer}>
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
