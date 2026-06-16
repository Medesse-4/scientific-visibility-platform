import type { Metadata } from "next";
import "./globals.css";
import { getCurrentUser } from "@/lib/security";
import { NavBar } from "@/components/NavBar";

export const metadata: Metadata = {
  title: "ScienceVista — Portail scientifique professionnel",
  description: "Plateforme personnelle pour publier analyses de données, rapports statistiques et articles scientifiques avec profils, commentaires et modération."
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  return (
    <html lang="fr">
      <body>
        <NavBar user={user ? { name: user.name, role: user.role } : null} />
        {children}
      </body>
    </html>
  );
}
