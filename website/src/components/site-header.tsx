"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Work", href: "#work" },
  { label: "Buddha Academy", href: "#academy" },
  { label: "Buddhist Heritage", href: "#heritage" },
  { label: "Our Impact", href: "#impact" },
  { label: "News & Activities", href: "#news" },
  { label: "Get Involved", href: "#involved" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner page-shell">
        <a className="brand" href="#home" aria-label="All Nepal Himalayan Buddhist Association home">
          <span className="brand-mark" aria-hidden="true">अ</span>
          <span className="brand-copy">
            <span className="brand-name">All Nepal Himalayan</span>
            <span className="brand-subtitle">Buddhist Association</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>

        <a className="header-contact" href="#contact">
          Contact <ArrowUpRight size={14} aria-hidden="true" />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav${isMenuOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        hidden={!isMenuOpen}
      >
        {navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
