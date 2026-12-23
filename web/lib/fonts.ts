import { Cormorant_Garamond, Inter } from "next/font/google";

export const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});
