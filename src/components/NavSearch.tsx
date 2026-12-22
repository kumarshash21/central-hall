"use client";
import { usePathname, useRouter } from "next/navigation";

// Round search button in the header: focuses the tool search on the home page, otherwise goes there.
export default function NavSearch() {
  const path = usePathname();
  const router = useRouter();
  return (
    <button className="icon-btn nav-search" aria-label="Search tools" title="Search tools (⌘K)"
      onClick={() => (path === "/" ? window.dispatchEvent(new Event("focus-tool-search")) : router.push("/#search"))}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
    </button>
  );
}
