import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://uttarpradeshcensus.vercel.app/"), // Replace with actual domain later
  title: {
    default: "UP Census 2011 Data — District Facts, Figures & Analysis",
    template: "%s | UP Census 2011 Data",
  },
  description:
    "Explore the complete Census 2011 data for all 75 districts of Uttar Pradesh. Population statistics, literacy rates, demographics, sex ratio, and official District Census Handbooks.",
  keywords: [
    "UP Census 2011 data",
    "Uttar Pradesh Census 2011",
    "UP districts population",
    "UP literacy rate",
    "Uttar Pradesh demographics",
    "District Census Handbook UP",
    "Bahraich census",
    "Shravasti census",
    "Lucknow census",
    "Varanasi census",
    "Prayagraj census",
  ],
  authors: [{ name: "UP Census Analytics" }],
  creator: "UP Census Analytics",
  openGraph: {
    title: "UP Census 2011 Data — District Facts, Figures & Analysis",
    description:
      "Explore complete Census 2011 data for all 75 districts of India's most populous state. Dive into demographics, literacy, and population stats.",
    url: "https://up-census-2011.vercel.app",
    siteName: "UP Census 2011",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UP Census 2011 Data",
    description:
      "Explore the complete Census 2011 data for all 75 districts of Uttar Pradesh.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
