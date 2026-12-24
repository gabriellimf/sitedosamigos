import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka" });

export const metadata: Metadata = {
  title: { default: "Site dos Amigos", template: "%s | Site dos Amigos" },
  description: "Ferramentas para festas com amigos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${fredoka.variable} bg-ink bg-glow bg-no-repeat font-sans text-white antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
