import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { PersonalizationProvider } from "@/lib/context/personalization-context";
import localFont from "next/font/local";

// The font files live in app/fonts, so building the site doesn't depend on Google Fonts
const headingFont = localFont({
  src: "./fonts/outfit.woff2",
  weight: "300 600",
  variable: "--font-heading",
});

const bodyFont = localFont({
  src: "./fonts/ibm-plex-sans.woff2",
  weight: "400 600",
  variable: "--font-body",
});

const interFont = localFont({
  src: "./fonts/inter.woff2",
  weight: "300 600",
  variable: "--font-inter",
});

const vibrantFont = localFont({
  src: "./fonts/bricolage-grotesque.woff2",
  weight: "400 700",
  variable: "--font-vibrant",
});

export const metadata: Metadata = {
  title: "Jenny's Design Portfolio",
  description:
    "A personal portfolio that adapts theme, density, and motion based on how you like to move through the work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${headingFont.variable} ${bodyFont.variable} ${interFont.variable} ${vibrantFont.variable} antialiased`}
        style={{ backgroundColor: 'var(--background-primary)', color: 'var(--text-primary)' }}
      >
        {/* Google tag (gtag.js). Only on the published site, so local visits aren't counted */}
        {process.env.NODE_ENV === 'production' && (
          <>
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=G-CRNKX3EVW4"
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                if (['localhost', '127.0.0.1'].includes(location.hostname)) {
                  window['ga-disable-G-CRNKX3EVW4'] = true;
                }
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-CRNKX3EVW4');
              `}
            </Script>
          </>
        )}
        <PersonalizationProvider>{children}</PersonalizationProvider>
      </body>
    </html>
  );
}
