import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import FooterWrapper from "@/components/common/FooterWrapper";
import Script from "next/script"; // 👈 Add this import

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
  // 👇 Add this — handles the Google Search Console meta tag automatically
  verification: {
    google: "IJu5lOdJqhd2k_BvwntuNLivsoa5lz-qCPyJBRnPTps",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <Script id="gtm-head" strategy="beforeInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-5D4GW49H');`}
        </Script>

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XVDS277XRL"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XVDS277XRL');`}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {/* GTM noscript - must be first inside <body> */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5D4GW49H"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <Navbar />
        {children}
        <FooterWrapper />
      </body>
    </html>
  );
}