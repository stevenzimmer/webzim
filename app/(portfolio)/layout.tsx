import { Bricolage_Grotesque } from "next/font/google";
import Nav from "@/components/layout/Nav";
import { PortfolioFooter } from "@/components/portfolio/ui";
import "@/styles/portfolio.css";

const editorialDisplay = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-editorial-display",
});

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`portfolio-site ${editorialDisplay.variable}`}>
      <Nav editorial />
      <main id="content" tabIndex={-1}>
        {children}
      </main>
      <PortfolioFooter />
    </div>
  );
}
