import type { Metadata, Viewport } from "next";
import { Manrope, Unbounded } from "next/font/google";
import "./globals.css";

const display = Unbounded({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["600", "700"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Kazakhstan Travel — частные туры из Алматы на внедорожнике с гидом",
  description:
    "Чарын, Кольсай, Каинды, Алтын-Эмель и Большое Алматинское озеро. Только ваша компания, гид-водитель встречает в отеле. Работаем с 2011 года.",
  metadataBase: new URL("https://almaty-travel-redesign.vercel.app"),
  openGraph: {
    title: "Частные туры из Алматы с гидом-водителем",
    description: "Чарын, Кольсай, Каинды и Алтын-Эмель — в вашем темпе. С 2011 года.",
    images: [{ url: "/photos/friends-lake.jpg" }],
    locale: "ru_RU",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#fbfaf6" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${display.variable} ${body.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
