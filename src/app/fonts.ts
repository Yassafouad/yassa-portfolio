import { Bricolage_Grotesque, IBM_Plex_Sans_Arabic, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  display: "swap",
});

const sans = Instrument_Sans({
  variable: "--font-sans-face",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/** Arabic pages: one family for text and headings (it also has Latin glyphs). */
const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic-face",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const fontVariables = [display.variable, sans.variable].join(" ");
export const arabicFontVariables = [display.variable, sans.variable, arabic.variable].join(" ");
