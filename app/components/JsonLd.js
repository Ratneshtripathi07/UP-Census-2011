import { siteConfig } from '../../data/seoKeywords';
import { stateData } from '../../data/districts';

export function HomeJsonLd() {
  const baseUrl = siteConfig.url;

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'UP Census 2011 Data Portal',
    alternateName: ['Uttar Pradesh Census 2011', 'UP Census Analytics'],
    url: baseUrl,
    description: siteConfig.description,
    inLanguage: ['en-IN', 'hi-IN'],
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseUrl}/#districts?search={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const datasetSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Census 2011 Uttar Pradesh District-Wise Statistics & Demographics',
    description:
      'Official Census 2011 population, literacy rate, sex ratio, demographics, and administrative handbook data for all 75 districts of Uttar Pradesh.',
    url: baseUrl,
    creator: {
      '@type': 'GovernmentOrganization',
      name: 'Office of the Registrar General & Census Commissioner, India',
      url: 'https://censusindia.gov.in/',
    },
    publisher: {
      '@type': 'Organization',
      name: 'UP Census Analytics',
      url: baseUrl,
    },
    spatialCoverage: {
      '@type': 'Place',
      name: 'Uttar Pradesh, India',
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 26.8467,
        longitude: 80.9462,
      },
    },
    temporalCoverage: '2011-01-01/2011-12-31',
    variableMeasured: [
      'Total Population',
      'Male Population',
      'Female Population',
      'Literacy Rate',
      'Male Literacy Rate',
      'Female Literacy Rate',
      'Sex Ratio',
      'Child Sex Ratio (0-6)',
      'Population Density',
      'Geographical Area',
      'Urban Population Percentage',
      'Decadal Population Growth',
      'Scheduled Castes (SC) Percentage',
      'Scheduled Tribes (ST) Percentage',
      'Religious Demographics',
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What was the total population of Uttar Pradesh in Census 2011?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `As per Census 2011, the total population of Uttar Pradesh was 199,812,341 (approx. 19.98 Crore), comprising 104,480,510 males and 95,331,831 females. UP accounted for 16.5% of India's total population.`,
        },
      },
      {
        '@type': 'Question',
        name: 'Which district has the highest literacy rate in Uttar Pradesh?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Gautam Buddha Nagar (Noida/Greater Noida) recorded the highest literacy rate in Uttar Pradesh at 80.12%, followed by Kanpur Nagar at 79.65% and Auraiya at 78.95%.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which district has the lowest literacy rate in Uttar Pradesh?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Shravasti recorded the lowest literacy rate in Uttar Pradesh at 46.74%, followed by Bahraich at 49.36% and Balrampur at 49.51%.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which district in Uttar Pradesh has the highest sex ratio?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Jaunpur has the highest sex ratio in Uttar Pradesh with 1024 females per 1000 males, followed by Azamgarh (1019) and Deoria (1017).',
        },
      },
      {
        '@type': 'Question',
        name: 'Which is the most populous district in Uttar Pradesh?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Prayagraj (Allahabad) was the most populous district in Uttar Pradesh according to Census 2011 with a population of 5,954,391, followed by Moradabad (4,772,006) and Ghaziabad (4,681,645).',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the overall literacy rate and sex ratio of Uttar Pradesh?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'According to Census 2011, the overall literacy rate of Uttar Pradesh was 67.68% (Male literacy: 77.28%, Female literacy: 57.18%), and the sex ratio was 912 females per 1000 males.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

export function DistrictJsonLd({ district, rankPop, rankLit, rankSex }) {
  if (!district || !district.census) return null;

  const baseUrl = siteConfig.url;
  const pageUrl = `${baseUrl}/district/${district.slug}`;
  const { census } = district;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Districts',
        item: `${baseUrl}/#districts`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${district.name} District Census 2011`,
        item: pageUrl,
      },
    ],
  };

  const datasetSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: `${district.name} District Census 2011 Data & Demographics`,
    description: `Official Census 2011 facts and statistical data for ${district.name} district, ${district.division} division, Uttar Pradesh. Population: ${census.population.toLocaleString('en-IN')}, Literacy Rate: ${census.literacy}%, Sex Ratio: ${census.sexRatio}.`,
    url: pageUrl,
    creator: {
      '@type': 'GovernmentOrganization',
      name: 'Office of the Registrar General & Census Commissioner, India',
      url: 'https://censusindia.gov.in/',
    },
    publisher: {
      '@type': 'Organization',
      name: 'UP Census Analytics',
      url: baseUrl,
    },
    spatialCoverage: {
      '@type': 'AdministrativeArea',
      name: `${district.name} District, Uttar Pradesh`,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: 'Uttar Pradesh, India',
      },
    },
    temporalCoverage: '2011-01-01/2011-12-31',
  };

  const administrativeSchema = {
    '@context': 'https://schema.org',
    '@type': 'AdministrativeArea',
    name: `${district.name} District`,
    alternateName: [`${district.name} Jila`, `${district.name} Zila`],
    description: district.description || `${district.name} district in Uttar Pradesh, India.`,
    url: pageUrl,
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: `${district.division} Division, Uttar Pradesh`,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `What was the population of ${district.name} in Census 2011?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `According to Census 2011, the total population of ${district.name} district was ${census.population.toLocaleString('en-IN')}, comprising ${census.male.toLocaleString('en-IN')} males and ${census.female.toLocaleString('en-IN')} females.${rankPop ? ` ${district.name} ranks #${rankPop} in total population among all 75 districts in Uttar Pradesh.` : ''}`,
        },
      },
      {
        '@type': 'Question',
        name: `What is the literacy rate of ${district.name} district?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `The overall literacy rate of ${district.name} district is ${census.literacy}%. Male literacy is ${census.maleLiteracy}% and female literacy is ${census.femaleLiteracy}%.${rankLit ? ` ${district.name} ranks #${rankLit} in literacy in Uttar Pradesh.` : ''}`,
        },
      },
      {
        '@type': 'Question',
        name: `What is the sex ratio of ${district.name} district?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `The sex ratio of ${district.name} district is ${census.sexRatio} females per 1000 males (Child sex ratio: ${census.childSexRatio} per 1000).${rankSex ? ` It ranks #${rankSex} in sex ratio across Uttar Pradesh.` : ''}`,
        },
      },
      {
        '@type': 'Question',
        name: `What is the area and population density of ${district.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${district.name} covers a geographical area of ${census.area.toLocaleString('en-IN')} sq km with a population density of ${census.density.toLocaleString('en-IN')} people per sq km.`,
        },
      },
      {
        '@type': 'Question',
        name: `Which administrative division does ${district.name} belong to?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${district.name} district is part of the ${district.division} division of Uttar Pradesh with headquarters located at ${district.headquarters || district.name}.`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(administrativeSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
