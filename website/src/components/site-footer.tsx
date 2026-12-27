import Link from "next/link";
import { getAboutContent } from "@/lib/about";

const footerLinks = [
  { label: "About the Association", href: "/about" },
  { label: "Our work", href: "/#work" },
  { label: "Buddha Academy", href: "/#academy" },
  { label: "News & activities", href: "/#news" },
];

export async function SiteFooter() {
  const about = await getAboutContent();
  const phoneHref = about.contactPhone.replace(/[^\d+]/g, "");

  return (
    <footer className="site-footer">
      <div className="page-shell footer-main">
        <div className="footer-identity">
          <Link className="brand brand-light" href="/" aria-label={`${about.organization} home`}>
            <span className="brand-mark" aria-hidden="true">अ</span>
            <span className="brand-copy">
              <span className="brand-name">All Nepal Himalayan</span>
              <span className="brand-subtitle">Buddhist Association</span>
            </span>
          </Link>
          <p className="footer-slogan">Compassion Beyond Boundaries.</p>
          <p className="footer-nepali" lang="ne">अखिल नेपाल हिमाली बौद्ध संघ</p>
        </div>

        <nav className="footer-navigation" aria-label="Footer navigation">
          <p className="footer-label">Explore</p>
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </nav>

        <div className="footer-focus">
          <p className="footer-label">Our focus</p>
          <Link href="/#work">Education &amp; child welfare</Link>
          <Link href="/buddhist-heritage">Buddhist heritage &amp; preservation</Link>
          <Link href="/#work">Healthcare &amp; medical services</Link>
          <Link href="/#work">Humanitarian &amp; community development</Link>
        </div>

        <div className="footer-contact-copy">
          <p className="footer-label">Contact</p>
          <p className="footer-organization">{about.organization}</p>
          <a href={`mailto:${about.contactEmail}`}>{about.contactEmail}</a>
          <a href={`tel:${phoneHref}`}>{about.contactPhone}</a>
          <address>{about.contactAddress}</address>
          <Link className="footer-contact-link" href="/contact">Contact page <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="footer-bottom page-shell">
        <span>© 2026 {about.organization}</span>
        <span>Preserving heritage. Serving humanity.</span>
      </div>
    </footer>
  );
}
