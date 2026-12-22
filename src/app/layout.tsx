import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Abhijit Kumar — Software Engineer", template: "%s · Abhijit Kumar" },
  description: "Abhijit Kumar builds backend systems, real-time software, and practical AI tools. Selected work, engineering notes, and contact.",
  openGraph: { title: "Abhijit Kumar — Software Engineer", description: "Backend systems, distributed work, and applied AI.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body id="top"><ThemeProvider><a className="skip-link" href="#content">Skip to content</a><SiteHeader />{children}<SiteFooter /></ThemeProvider></body></html>;
}
