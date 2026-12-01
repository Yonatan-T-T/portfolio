import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Yonatan Teshome Tilahun — Software Engineer",
  description:
    "Software Engineer combining a dual academic background in Software Engineering (BSSE) and Accounting (BA) to architect enterprise systems, financial platforms, and modern web applications.",
  keywords: [
    "Yonatan Teshome Tilahun",
    "Software Engineer",
    "TypeScript",
    "React",
    "Next.js",
    ".NET",
    "Enterprise Systems",
    "FinTech",
    "Ethiopia",
  ],
  authors: [{ name: "Yonatan Teshome Tilahun" }],
  openGraph: {
    title: "Yonatan Teshome Tilahun — Software Engineer",
    description:
      "Bridging complex financial workflows and technical execution to deliver high-performance, scalable software solutions.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Prevents light/dark flash before React hydration
const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('yonatan-portfolio-theme');
    var isDark = stored !== 'light';
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yonatan Teshome Tilahun",
  jobTitle: "Software Engineer",
  email: "mailto:yonatan12tilahun@gmail.com",
  telephone: "+251-933-68-20-59",
  sameAs: ["https://github.com/Yonatan-T-T"],
  alumniOf: [
    "HiLCoE School of Computer Science and Technology",
    "St. Mary’s University",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body
        className={`${plusJakarta.variable} ${jetbrainsMono.variable} font-sans min-h-screen bg-background text-foreground`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
