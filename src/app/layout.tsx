import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chefchansvt.com"),
  title: "Samuel Chef & Chan | Chinese Restaurant & Sushi Bar | Voorhees, NJ",
  description:
    "A beloved local favorite for Chinese cuisine and sushi in Voorhees, NJ. Fresh flavors, welcoming hospitality, and 10+ years of loyal customers. Order online for dine-in or takeout.",
  keywords: [
    "Chinese Restaurant Voorhees NJ",
    "Best Chinese Food Voorhees",
    "Chinese Takeout Voorhees",
    "Chinese Restaurant Near Me",
    "Chinese Food White Horse Road",
    "Chinese Restaurant Camden County",
    "Chinese Restaurant South Jersey",
    "Sushi Voorhees NJ",
    "Chinese & Sushi Restaurant Voorhees",
    "Family Chinese Restaurant Voorhees",
    "Samuel Chef & Chan",
    "Chef Chan Voorhees",
    "Orange Beef Voorhees",
    "General Tso's Chicken Voorhees",
    "Sushi Bar Voorhees NJ",
    "Chinese Restaurant 08043",
    "Takeout Chinese Food South Jersey",
  ],
  authors: [{ name: "Samuel Chef & Chan" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Samuel Chef & Chan | Chinese Restaurant & Sushi Bar | Voorhees, NJ",
    description:
      "Where Great Food Meets Genuine Hospitality. A beloved local favorite for Chinese cuisine, sushi, and warm, attentive service in Voorhees, NJ.",
    url: "https://chefchansvt.com",
    siteName: "Samuel Chef & Chan",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/restaurant/exterior.webp",
        width: 1200,
        height: 630,
        alt: "Samuel Chef & Chan - Chinese Restaurant & Sushi Bar in Voorhees, NJ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Samuel Chef & Chan | Chinese Restaurant & Sushi Bar",
    description:
      "Where Great Food Meets Genuine Hospitality. A beloved local favorite in Voorhees, NJ.",
    images: ["/images/restaurant/exterior.webp"],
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
  alternates: {
    canonical: "https://chefchansvt.com",
  },
};

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Samuel Chef & Chan",
  image: ["/images/restaurant/exterior.webp", "/images/restaurant/interior-1.webp"],
  url: "https://chefchansvt.com",
  telephone: "(856) 783-6161",
  address: {
    "@type": "PostalAddress",
    streetAddress: "300 White Horse Rd E #4",
    addressLocality: "Voorhees Township",
    addressRegion: "NJ",
    postalCode: "08043",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 39.8459,
    longitude: -74.9558,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["https://schema.org/Tuesday", "https://schema.org/Wednesday", "https://schema.org/Thursday"],
      opens: "11:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["https://schema.org/Friday", "https://schema.org/Saturday"],
      opens: "11:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "https://schema.org/Sunday",
      opens: "15:00",
      closes: "21:00",
    },
  ],
  servesCuisine: ["Chinese", "Sushi", "Japanese"],
  acceptsReservations: "false",
  menu: "https://chefchansvt.com/order/",
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "200",
    bestRating: "5",
  },
  hasMenu: {
    "@type": "Menu",
    url: "https://chefchansvt.com/order/",
    hasMenuSection: [
      {
        "@type": "MenuSection",
        name: "Chinese Cuisine",
        hasMenuItem: [
          { "@type": "MenuItem", name: "Orange Beef" },
          { "@type": "MenuItem", name: "Sweet & Sour Chicken" },
          { "@type": "MenuItem", name: "General Tso's Chicken" },
          { "@type": "MenuItem", name: "Lo Mein" },
          { "@type": "MenuItem", name: "Hot & Sour Soup" },
          { "@type": "MenuItem", name: "Egg Rolls" },
        ],
      },
      {
        "@type": "MenuSection",
        name: "Sushi Bar",
        hasMenuItem: [
          { "@type": "MenuItem", name: "Dragon Roll" },
          { "@type": "MenuItem", name: "Sushi Deluxe" },
          { "@type": "MenuItem", name: "California Roll" },
          { "@type": "MenuItem", name: "Spicy Tuna Roll" },
        ],
      },
    ],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Samuel Chef & Chan",
  description:
    "A cozy and relaxed local restaurant featuring traditional Chinese cuisine alongside a sushi bar. Known for exceptional hospitality, friendly service, and consistent food quality.",
  url: "https://chefchansvt.com",
  telephone: "(856) 783-6161",
  address: {
    "@type": "PostalAddress",
    streetAddress: "300 White Horse Rd E #4",
    addressLocality: "Voorhees Township",
    addressRegion: "NJ",
    postalCode: "08043",
    addressCountry: "US",
  },
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 39.8459,
      longitude: -74.9558,
    },
    geoRadius: "15 mi",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="geo.region" content="US-NJ" />
        <meta name="geo.placename" content="Voorhees Township" />
        <meta name="geo.position" content="39.8459;-74.9558" />
        <meta name="ICBM" content="39.8459, -74.9558" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}