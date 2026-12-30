"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Committee", href: "/board-members" },
  { label: "Our Work", href: "/our-work" },
  { label: "Buddha Academy", href: "/buddha-academy" },
  { label: "Buddhist Heritage", href: "/buddhist-heritage" },
  { label: "Our Impact", href: "/our-impact" },
  { label: "News & Activities", href: "/news" },
  { label: "Get Involved", href: "/get-involved", cta: true },
  { label: "Contact", href: "/contact" },
];

function isCurrentPage(href: string, pathname: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const headerClassName = `site-header${overlay ? " site-header-overlay" : ""}`;

  return (
    <header className={headerClassName}>
      <div className="header-inner page-shell">
        <Link
          className="brand"
          href="/"
          aria-label="अखिल नेपाल हिमाली बौद्ध संघ — All Nepal Himalayan Buddhist Association home"
        >
          <Image
            className="brand-logo"
            src="/images/dharma-wheel-logo.png"
            alt=""
            width={58}
            height={58}
          />
          <span className="brand-copy">
            <Image
              className="brand-tibetan"
              src="/images/tibetan-name-line.png"
              alt="Tibetan name of the All Nepal Himalayan Buddhist Association, as printed on the Association's identity card"
              width={2214}
              height={163}
              sizes="240px"
            />
            <span className="brand-name-ne" lang="ne">अखिल नेपाल हिमाली बौद्ध संघ</span>
            <span className="brand-name-en">ALL NEPAL HIMALAYAN BUDDHIST ASSOCIATION</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              className={`nav-link${item.cta ? " nav-cta" : ""}${isCurrentPage(item.href, pathname) ? " is-current" : ""}`}
              key={item.href}
              href={item.href}
              aria-current={isCurrentPage(item.href, pathname) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav${isMenuOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        hidden={!isMenuOpen}
      >
        {navigation.map((item) => (
          <Link
            className={`nav-link${item.cta ? " nav-cta" : ""}${isCurrentPage(item.href, pathname) ? " is-current" : ""}`}
            key={item.href}
            href={item.href}
            aria-current={isCurrentPage(item.href, pathname) ? "page" : undefined}
            onClick={() => setIsMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
