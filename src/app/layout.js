import { Inter, Playfair, Poppins } from "next/font/google";
import Head from 'next/head'; // Import Head component
import "./globals.css";

const inter = Inter({
  weight: ["400", "700", "800"],
  style: ["normal"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair({
  weight: ["400", "700", "800"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  weight: ["100", "300", "200", "400", "700", "800"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "Omayer Hamdi",
  description: "Front-End Developer and Elementor Expert",
  openGraph: {
    title: "Omayer Hamdi - Front-End Developer",
    description: "Portfolio of Omayer Hamdi, a Front-End Developer and Elementor Expert.",
    url: "https://omayerhamdi.vercel.app",
    type: "website",
    images: [
      {
        url: "https://omayerhamdi.vercel.app/og-image.jpg",
        width: 800,
        height: 600,
        alt: "The profile of Omayer Hamdi",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />

        {/* Open Graph Meta Tags */}
        <meta property="og:title" content={metadata.openGraph.title} />
        <meta property="og:description" content={metadata.openGraph.description} />
        <meta property="og:url" content={metadata.openGraph.url} />
        <meta property="og:type" content={metadata.openGraph.type} />
        <meta property="og:image" content={metadata.openGraph.images[0].url} />
        <meta property="og:image:width" content={metadata.openGraph.images[0].width} />
        <meta property="og:image:height" content={metadata.openGraph.images[0].height} />
        <meta property="og:image:alt" content={metadata.openGraph.images[0].alt} />
        
        {/* Google Search Console Verification */}
        {/* <meta name="google-site-verification" content="uy0VYXnXi0EqA_cjnQqvMtlZfI3Fui6zSqjPG89rK0E" /> */}
      </Head>

      <link rel="icon" href="/icon.svg" />

      <body
        className={`${playfair.variable}, ${poppins.variable} ${inter.variable} max-w-[1480px] mx-auto bg-slate-900 leading-relaxed text-slate-400 antialiased selection:bg-orange-500 selection:text-slate-100 `}>
        {children}
      </body>
    </html>
  );
}