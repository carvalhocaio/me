import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AnchorFocus } from "./components/anchor-focus";
import { Header } from "./components/header";
import { RevealController } from "./components/reveal-controller";
import { SITE_URL } from "./lib/site";
import { LEGACY_THEME_STORAGE_KEY, THEME_STORAGE_KEY } from "./lib/theme";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const TITLE = "Caio Carvalho — Engenheiro de Dados";
const DESCRIPTION =
  "Engenheiro de Dados — plataformas de dados na GCP, Python e sistemas multi-agentes.";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: TITLE, template: "%s · Caio Carvalho" },
  description: DESCRIPTION,
  authors: [{ name: "Caio Carvalho", url: SITE_URL }],
  creator: "Caio Carvalho",
  keywords: [
    "engenharia de dados",
    "data engineering",
    "Python",
    "Google Cloud",
    "BigQuery",
    "Airflow",
    "dbt",
    "agentes de IA",
  ],
  alternates: { canonical: "./" },
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: "./",
    siteName: "Caio Carvalho",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "og.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
    { media: "(prefers-color-scheme: light)", color: "#f6f5f0" },
  ],
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Caio Carvalho",
  url: SITE_URL,
  jobTitle: "Engenheiro de Dados",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cuiabá",
    addressRegion: "MT",
    addressCountry: "BR",
  },
  knowsAbout: [
    "Engenharia de dados",
    "Python",
    "Google Cloud",
    "BigQuery",
    "dbt",
    "Apache Airflow",
    "Agentes de IA",
  ],
  sameAs: [
    "https://github.com/carvalhocaio",
    "https://www.linkedin.com/in/1caiocarvalho/",
    "https://dev.to/carvalhocaio",
  ],
};

const THEME_INIT_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');var p=null;try{p=localStorage.getItem('${THEME_STORAGE_KEY}');if(p===null){var o=localStorage.getItem('${LEGACY_THEME_STORAGE_KEY}');if(o==='dark'||o==='light'){p=o;localStorage.setItem('${THEME_STORAGE_KEY}',o);}localStorage.removeItem('${LEGACY_THEME_STORAGE_KEY}');}}catch(e){}if(p!=='dark'&&p!=='light'){p='system';}var t=p;if(p==='system'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}d.setAttribute('data-theme',t);d.setAttribute('data-theme-preference',p);})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-theme="dark"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          // trespass-ignore-next-line: xss-dangerouslysetinnerhtml — static theme bootstrap, no user input
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
      </head>
      <body
        className="min-h-screen font-sans antialiased"
        suppressHydrationWarning
      >
        <a
          href="#main"
          className="sr-only z-50 border border-(--accent) bg-(--bg) px-4 py-3 font-mono text-xs text-(--text) focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:inline-flex focus:min-h-11 focus:items-center"
        >
          pular para o conteúdo
        </a>
        <div className="noise-overlay" aria-hidden="true" />
        <AnchorFocus />
        <RevealController />
        <Header />
        {children}
        <script
          type="application/ld+json"
          // trespass-ignore-next-line: xss-dangerouslysetinnerhtml — static JSON-LD constant, no user input
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </body>
    </html>
  );
}
