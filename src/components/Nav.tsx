import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import NavLinks from "./NavLinks";
import NavSearch from "./NavSearch";

// Header modelled on greyorange.com: logo left, grey pill menu centred, search + gradient pill CTA right.
export default function Nav({ right }: { right?: React.ReactNode }) {
  return (
    <nav className="nav">
      <div className="nav-in">
        <Link href="/" className="brand" aria-label="GreyOrange Support Portal — home">
          <img src="/greyorange-logo.png" alt="GreyOrange" width={284} height={62} className="brand-logo" />
          <span className="brand-sep" aria-hidden />
          <span className="brand-name">Support Portal</span>
        </Link>
        <NavLinks />
        <div className="nav-r">
          <NavSearch />
          {right}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
