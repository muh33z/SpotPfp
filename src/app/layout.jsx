import "./globals.css";
import StructuredData from "@/components/StructuredData";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import Analytics from "@/components/Analytics";

export const metadata = {
  title: {
    default: "SpotPFP - Download Spotify Album Art for Free",
    template: "%s | SpotPFP"
  },
  description: "Download high-quality Spotify album art for free. Perfect for profile pictures and social media.",
  keywords: ["spotify album art downloader", "spotify pfp maker", "download album covers", "spotify artwork", "album art download", "spotify cover art", "free album art"],
  authors: [{ name: "SpotPFP" }],
  creator: "SpotPFP",
  publisher: "SpotPFP",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://spotpfp.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "SpotPFP - Download Spotify Album Art for Free",
    description: "Download high-quality Spotify album art for free. Perfect for profile pictures and social media.",
    type: "website",
    locale: "en_US",
    siteName: "SpotPFP",
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SpotPFP - Download Spotify Album Art',
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SpotPFP - Download Spotify Album Art for Free",
    description: "Download high-quality Spotify album art for free. Perfect for profile pictures and social media.",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/manifest.json',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#1DB954" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <StructuredData />
        <Analytics />
      </head>
      <body>
        <ServiceWorkerRegistration />
        {children}
      </body>
    </html>
  );
}
