import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import FooterWrapper from "@/components/common/FooterWrapper";
import Script from "next/script"; // <-- 1. Added this import

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "GMD Auto Group",
    template: "GMD - %s",
  },
  description: "GMD Auto Group provides trusted automotive repair and servicing across Western Australia and Tasmania. Book online or visit us in Maylands WA or Moonah TAS.",
  keywords: ["GMD Auto Group", "auto repair", "car service WA", "car service TAS", "Maylands mechanic", "Moonah mechanic", "insurance repairs"],
  openGraph: {
    title: "GMD Auto Group",
    description: "Trusted auto repair and servicing across WA and TAS.",
    url: "https://www.gmdautogroup.com.au",
    siteName: "GMD Auto Group",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XVDS277XRL"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XVDS277XRL');
          `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <Navbar />
        {children}
        <FooterWrapper />
      </body>
    </html>
  );
}