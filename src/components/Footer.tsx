import Link from "next/link";
import { RobotLane } from "./Robots";

// Footer modelled on greyorange.com: black, four columns, faded headings, policy row underneath.
const GO = "https://www.greyorange.com";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-robots"><RobotLane /></div>
      <div className="footer-main">
        <div className="footer-col">
          <Link href="/" className="footer-logo" aria-label="Support Portal — home">
            <img src="/greyorange-logo.png" alt="GreyOrange" width={284} height={62} />
          </Link>
          <p className="footer-tagline">Every support tool, one place.</p>
          <Link href="/" className="btn">Browse all tools</Link>
        </div>

        <div className="footer-col">
          <p className="footer-title">Support Portal</p>
          <ul>
            <li><Link href="/">All tools</Link></li>
            <li><Link href="/admin">Admin</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-title">GreyOrange</p>
          <ul>
            <li><a href={GO} {...ext}>greyorange.com</a></li>
            <li><a href={`${GO}/insights/blog/`} {...ext}>Blog</a></li>
            <li><a href={`${GO}/our-customers/`} {...ext}>Our Customers</a></li>
            <li><a href={`${GO}/company/careers/`} {...ext}>Careers</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-title">Headquarters</p>
          <p className="footer-addr">3975 Lakefield Court<br />Suite 110<br />Suwanee, GA 30024</p>
          <a className="footer-more" href="https://g.page/r/CS8SLn1_6aveEAE" {...ext}>Get directions →</a>
          <div className="footer-social">
            <a href="https://www.linkedin.com/company/gogreyorange" aria-label="GreyOrange on LinkedIn" {...ext}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z" /></svg>
            </a>
            <a href="https://www.youtube.com/@GoGreyOrange" aria-label="GreyOrange on YouTube" {...ext}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.75 15.02V8.98L15.5 12z" /></svg>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <ul>
          <li><a href={`${GO}/privacy-policy/`} {...ext}>Privacy Policy</a></li>
          <li><a href={`${GO}/csr-policy-page/`} {...ext}>CSR Policy</a></li>
          <li><a href={`${GO}/sitemap/`} {...ext}>Sitemap</a></li>
        </ul>
        <p>Copyright © {new Date().getFullYear()} GreyOrange. All Rights Reserved. · Internal use only</p>
      </div>
    </footer>
  );
}
