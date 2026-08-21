import "./globals.css";
import { globalSeoKeywords, siteConfig } from "../data/seoKeywords";

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "UP Census 2011 Data: All 75 Districts Population, Literacy & Demographics",
    template: "%s | UP Census 2011 Data",
  },
  description:
    "Complete official Census 2011 statistics for all 75 districts of Uttar Pradesh. District-wise population ranking, literacy rates, sex ratio, density, religious demographics, and District Census Handbooks (DCHB).",
  keywords: globalSeoKeywords,
  authors: [{ name: siteConfig.author, url: siteConfig.url }],
  creator: siteConfig.author,
  publisher: siteConfig.name,
  applicationName: siteConfig.name,
  generator: "Next.js",
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "hi-IN": "/",
    },
  },
  openGraph: {
    title: "UP Census 2011 Data — Complete 75 Districts Statistics & Demographics",
    description:
      "Explore official Census 2011 facts for all 75 districts of Uttar Pradesh. Population, literacy rate, sex ratio, density, and District Census Handbooks.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg/1200px-Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg",
        width: 1200,
        height: 630,
        alt: "Uttar Pradesh Census 2011 Portal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UP Census 2011 Data: 75 Districts Facts & Figures",
    description:
      "Explore Census 2011 population, literacy, sex ratio & demographics for all 75 districts of Uttar Pradesh.",
    images: ["https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg/1200px-Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg"],
  },
  category: "Demographics & Government Statistics",
  classification: "Educational, Research, Government Data",
  other: {
    "google-adsense-account": "ca-pub-7473153533394813",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-adsense-account" content="ca-pub-7473153533394813" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7473153533394813"
          crossOrigin="anonymous"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
