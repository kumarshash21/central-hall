"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Centre menu in a grey pill, current page in orange (as on greyorange.com).
export default function NavLinks() {
  const path = usePathname();
  const cls = (href: string) => (href === "/" ? path === "/" : path.startsWith(href)) ? "on" : undefined;
  return (
    <div className="nav-links">
      <Link href="/" className={cls("/")}>All tools</Link>
      <a href="https://www.greyorange.com/" target="_blank" rel="noopener noreferrer">greyorange.com
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M7 17 17 7M8 7h9v9" /></svg>
      </a>
    </div>
  );
}
