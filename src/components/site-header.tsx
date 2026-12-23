"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();
  return <header className="site-header"><div className="site-header-inner">
    <Link href="/" className="wordmark" aria-label="Abhijit Kumar, home"><span className="wordmark-mark">ak<span>.</span></span><span className="wordmark-name">abhijit kumar</span></Link>
    <nav aria-label="Primary navigation" className="main-nav">
      <Link href="/#work">work</Link><Link href="/experience" aria-current={pathname === "/experience" ? "page" : undefined}>experience</Link><Link href="/#notes">notes</Link><Link href="/#about">about</Link>
      <ThemeToggle />
    </nav>
  </div></header>;
}
