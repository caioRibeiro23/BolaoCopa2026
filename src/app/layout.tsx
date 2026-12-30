import type { Metadata } from "next";
import { Bebas_Neue, Inter, Oswald, Roboto, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: "400",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bolão Bolazzo",
  description:
    "Participe do Bolão Bolazzo do Brasileirão e teste seus palpites a cada rodada.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-br"
      className={`${roboto.variable} ${inter.variable} ${bebasNeue.variable} ${oswald.variable} ${sourceSans.variable} h-full antialiased`}
      suppressHydrationWarning // Evita que extensões que mexem no HTML quebrem o app
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
        </body>
    </html>
  );
}
