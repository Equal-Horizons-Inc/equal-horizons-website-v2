import {
  EnvelopeSimple,
  GithubLogo,
  HeartStraight,
  InstagramLogo,
  ShieldCheck,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner shell">
        <section className="footer-brand-group" aria-label="About Equal Horizons">
          <Link className="footer-brand" href="/" aria-label="Equal Horizons home">
            <span>Equal <b>Horizons</b></span>
          </Link>
          <p className="footer-description">
            Open-source projects and learning resources built to make room for more people.
          </p>
        </section>

        <nav className="footer-nav" aria-label="Explore Equal Horizons">
          <h2>Explore</h2>
          <ul>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/projects">Our work</Link></li>
            <li><Link href="/tutorials">Courses</Link></li>
            <li><Link href="/get-involved">Get involved</Link></li>
          </ul>
        </nav>

        <nav className="footer-nav" aria-label="Connect with Equal Horizons">
          <h2>Connect</h2>
          <ul>
            <li>
              <a href="https://github.com/Equal-Horizons-Inc" target="_blank" rel="noreferrer">
                <GithubLogo aria-hidden="true" weight="bold" /> GitHub
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/equalhorizonsinc/?hl=en" target="_blank" rel="noreferrer">
                <InstagramLogo aria-hidden="true" weight="bold" /> Instagram
              </a>
            </li>
            <li>
              <a href="mailto:equalhorizonsinc@gmail.com">
                <EnvelopeSimple aria-hidden="true" weight="bold" /> Contact
              </a>
            </li>
          </ul>
        </nav>

        <nav className="footer-nav" aria-label="Support Equal Horizons">
          <h2>Support</h2>
          <ul>
            <li>
              <a href="https://hcb.hackclub.com/donations/start/equal-horizons" target="_blank" rel="noreferrer">
                <HeartStraight aria-hidden="true" weight="bold" /> Donate
              </a>
            </li>
            <li>
              <Link href="/privacy">
                <ShieldCheck aria-hidden="true" weight="bold" /> Privacy Policy
              </Link>
            </li>
          </ul>
        </nav>

        <div className="footer-bottom">
          <span>© {currentYear} Equal Horizons</span>
          <span>A 501(c)(3) nonprofit for a more open future.</span>
        </div>
      </div>
    </footer>
  );
}
