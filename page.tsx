import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "T&B Construction | Maçonnerie générale et gros œuvre à La Réunion",
  description:
    "T&B Construction accompagne particuliers et professionnels pour les travaux de maçonnerie générale, gros œuvre, fondations, dalles, coffrage, ferraillage et agrandissement sur toute l'île de La Réunion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
