import { Inter, Playfair, Poppins } from "next/font/google";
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
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <link rel="icon" href="/favicon.png" /> */}

      <body
        className={`${playfair.variable}, ${poppins.variable} ${inter.variable}  max-w-[1480px] mx-auto bg-slate-900 leading-relaxed text-slate-400 antialiased selection:bg-orange-500 selection:text-slate-100 `}>

        {children}

      </body>
    </html>
  );
}
