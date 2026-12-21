import type { Metadata, Viewport } from "next";
import "@fontsource-variable/instrument-sans";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { Masthead } from "@/components/shell/Masthead";

export const metadata: Metadata = {
  title: { default: "HD Studio", template: "%s · HD Studio" },
  description: "Website-Studio für individuelle Kundenprojekte.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f3f0e8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <a className="skip-link" href="#inhalt">Zum Inhalt springen</a>
        <Masthead />
        <main id="inhalt" tabIndex={-1}>{children}</main>
      </body>
    </html>
  );
}
