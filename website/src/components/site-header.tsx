"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/about" },
  { label: "Our Work", href: "/#work" },
  { label: "Buddha Academy", href: "/#academy" },
  { label: "Buddhist Heritage", href: "/#heritage" },
  { label: "Our Impact", href: "/#impact" },
  { label: "News & Activities", href: "/#news" },
  { label: "Get Involved", href: "/#involved", cta: true },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerClassName = `site-header${overlay ? " site-header-overlay" : ""}`;

  return (
    <header className={headerClassName}>
      <div className="header-inner page-shell">
        <Link className="brand" href="/" aria-label="All Nepal Himalayan Buddhist Association home">
          <span className="brand-mark" aria-hidden="true">अ</span>
          <span className="brand-copy">
            <span className="brand-name">All Nepal Himalayan</span>
            <span className="brand-subtitle">Buddhist Association</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              className={item.cta ? "nav-link nav-cta" : "nav-link"}
              key={item.href}
              href={item.href}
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
            className={item.cta ? "nav-link nav-cta" : "nav-link"}
            key={item.href}
            href={item.href}
            onClick={() => setIsMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
