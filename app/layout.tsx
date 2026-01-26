import type { Metadata } from "next";
import "./globals.css";
import { PersonalizationProvider } from "@/lib/context/personalization-context";
import { IBM_Plex_Sans, Inter, Outfit, Akshar } from "next/font/google";

const headingFont = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-heading",
});

const bodyFont = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-body",
});

const interFont = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

const aksharFont = Akshar({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-akshar",
});

// Temporarily disable Google Fonts to test if they're causing the 500 error
// const headingFont = Outfit({
//   subsets: ["latin"],
//   weight: ["300", "400", "500", "600"],
//   variable: "--font-heading",
// });

// const bodyFont = IBM_Plex_Sans({
//   subsets: ["latin"],
//   weight: ["400", "600"],
//   variable: "--font-body",
// });

// const interFont = Inter({
//   subsets: ["latin"],
//   weight: ["300", "400", "500", "600"],
//   variable: "--font-inter",
// });

// const aksharFont = Akshar({
//   subsets: ["latin"],
//   weight: ["300", "400", "500", "600"],
//   variable: "--font-akshar",
// });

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
      <head>
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-CRNKX3EVW4"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-CRNKX3EVW4');
            `,
          }}
        />
      </head>
      <body
        className={`${headingFont.variable} ${bodyFont.variable} ${interFont.variable} ${aksharFont.variable} antialiased`}
        style={{ backgroundColor: 'var(--background-primary)', color: 'var(--text-primary)' }}
      >
        <PersonalizationProvider>{children}</PersonalizationProvider>
      </body>
    </html>
  );
}
