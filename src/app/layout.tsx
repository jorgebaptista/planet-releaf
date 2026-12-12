import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Planet ReLeaf | Reflorestação em Portugal",
  description: "Explore o mapa de Portugal e simule missões de reflorestação com drones nesta demonstração interativa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-PT">
      <body className="antialiased">{children}</body>
    </html>
  );
}
