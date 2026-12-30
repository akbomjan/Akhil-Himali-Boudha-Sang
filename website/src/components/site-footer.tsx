import Image from "next/image";
import Link from "next/link";
import { getAboutContent } from "@/lib/about";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Committee", href: "/board-members" },
  { label: "Our Work", href: "/our-work" },
  { label: "Buddha Academy", href: "/buddha-academy" },
  { label: "Buddhist Heritage", href: "/buddhist-heritage" },
  { label: "Our Impact", href: "/our-impact" },
  { label: "News & Activities", href: "/news" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Contact", href: "/contact" },
];

export async function SiteFooter() {
  const about = await getAboutContent();
  const phoneHref = about.contactPhone.replace(/[^\d+]/g, "");

  return (
    <footer className="site-footer">
      <div className="page-shell footer-main">
        <div className="footer-identity">
          <Link
            className="brand brand-light"
            href="/"
            aria-label={`अखिल नेपाल हिमाली बौद्ध संघ — ${about.organization} home`}
          >
            <Image
              className="brand-logo"
              src="/images/dharma-wheel-logo.png"
              alt=""
              width={64}
              height={64}
            />
            <span className="brand-copy">
              <Image
                className="brand-tibetan"
                src="/images/tibetan-name-line.png"
                alt="Tibetan name of the All Nepal Himalayan Buddhist Association, as printed on the Association's identity card"
                width={2214}
                height={163}
                sizes="260px"
              />
              <span className="brand-name-ne" lang="ne">अखिल नेपाल हिमाली बौद्ध संघ</span>
              <span className="brand-name-en">ALL NEPAL HIMALAYAN BUDDHIST ASSOCIATION</span>
            </span>
          </Link>
          <p className="footer-description">{about.footerDescription}</p>
          <p className="footer-slogan">{about.slogan}</p>
        </div>

        <nav className="footer-navigation" aria-label="Footer navigation">
          <p className="footer-label">Explore</p>
          <div className="footer-navigation-columns">
            {[footerLinks.slice(0, 5), footerLinks.slice(5)].map((column, index) => (
              <div className="footer-navigation-column" key={index}>
                {column.map((link) => (
                  <Link key={link.href} href={link.href}>{link.label}</Link>
                ))}
              </div>
            ))}
          </div>
        </nav>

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
        <span>© 2026 {about.organization}. All Rights Reserved.</span>
        <span>{about.supportingStatement}</span>
      </div>
    </footer>
  );
}
