import { ArrowUpRight } from "lucide-react";

const footerLinks = [
  { label: "About the Association", href: "#about" },
  { label: "Our work", href: "#work" },
  { label: "Buddha Academy", href: "#academy" },
  { label: "News & activities", href: "#news" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="page-shell footer-main">
        <div className="footer-identity">
          <a className="brand brand-light" href="#home" aria-label="All Nepal Himalayan Buddhist Association home">
            <span className="brand-mark" aria-hidden="true">अ</span>
            <span className="brand-copy">
              <span className="brand-name">All Nepal Himalayan</span>
              <span className="brand-subtitle">Buddhist Association</span>
            </span>
          </a>
          <p className="footer-slogan">Compassion Beyond Boundaries.</p>
          <p className="footer-nepali" lang="ne">अखिल नेपाल हिमाली बौद्ध संघ</p>
        </div>

        <div className="footer-navigation">
          <p className="footer-label">Explore</p>
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </div>

        <div className="footer-focus">
          <p className="footer-label">Our focus</p>
          <a href="#work">Education &amp; child welfare</a>
          <a href="#heritage">Buddhist heritage &amp; preservation</a>
          <a href="#work">Healthcare &amp; medical services</a>
          <a href="#work">Humanitarian &amp; community development</a>
        </div>

        <div className="footer-contact-copy">
          <p className="footer-label">Contact</p>
          <p>For enquiries, partnerships, or ways to contribute, please get in touch with the Association.</p>
          <span className="contact-details-note">Verified contact details will be added here.</span>
          <a className="footer-contact-link" href="#involved">
            Ways to get involved <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="footer-bottom page-shell">
        <span>© 2026 All Nepal Himalayan Buddhist Association</span>
        <span>Preserving heritage. Serving humanity.</span>
      </div>
    </footer>
  );
}
