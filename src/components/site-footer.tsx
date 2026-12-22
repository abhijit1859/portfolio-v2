import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer"><div><span>© {new Date().getFullYear()} Abhijit Kumar</span><span className="footer-dot">·</span><span>Built with care in India.</span></div><Link href="#top">Back to top ↑</Link></footer>;
}
