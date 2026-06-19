import { Manrope, Playfair_Display } from "next/font/google";
import ScrollReveal from "./scroll-reveal";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata = {
  metadataBase: new URL("https://smartstartssolutions.com"),
  title: {
    default: "Smartstarts Solutions | Financial Systems for Growing Businesses",
    template: "%s | Smartstarts Solutions",
  },
  description:
    "Smartstarts Solutions builds financial structures, compliance frameworks, and business processes for startups and small businesses.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
