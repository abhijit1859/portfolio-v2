"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { InterfaceSound } from "./interface-sound";
import { ThemeToggle } from "./theme-toggle";

const destinations = ["work", "experience", "notes", "about"] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  return (
    <header className="site-header"><div className="site-header-inner">
      <Link href="/" className="wordmark" aria-label="Abhijit Kumar, home"><span className="wordmark-mark">ak<span>.</span></span><span className="wordmark-name">abhijit kumar</span></Link>
      <nav aria-label="Primary navigation" className="main-nav">
        {destinations.map(name => {
          if (name === "experience") {
            return <Link key={name} href="/experience" aria-current={pathname === "/experience" ? "page" : undefined}>{name}</Link>;
          }
          if (pathname === "/") {
            return <a key={name} href={`#${name}`} data-section={name} aria-current={hash === `#${name}` ? "location" : undefined}>{name}</a>;
          }
          const inSection = (name === "work" && pathname.startsWith("/projects/")) ||
            (name === "notes" && pathname.startsWith("/notes/"));
          return <Link key={name} href={`/#${name}`} data-section={name} aria-current={inSection ? "location" : undefined}>{name}</Link>;
        })}
        <div className="header-controls"><InterfaceSound /><ThemeToggle /></div>
      </nav>
    </div></header>
  );
}
