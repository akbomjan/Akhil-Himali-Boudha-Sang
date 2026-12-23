import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { getAboutContent } from "@/lib/about";

export async function ContactPageContent() {
  const about = await getAboutContent();
  const phoneHref = about.contactPhone.replace(/[^\d+]/g, "");

  return (
    <main id="main-content" className="contact-page">
      <section className="contact-intro page-shell" aria-labelledby="contact-title">
        <p className="section-kicker font-mono">GET IN TOUCH</p>
        <h1 id="contact-title" className="font-serif text-balance">Start a conversation.</h1>
        <p className="contact-lead">For enquiries, partnerships, or ways to contribute, contact the Association directly.</p>
      </section>

      <section className="contact-details-section section-pad" aria-label="Association contact information">
        <div className="page-shell">
          <p className="contact-organization">{about.organization}</p>
          <div className="contact-details-grid">
            <article className="contact-detail">
              <span className="contact-icon"><Mail size={20} aria-hidden="true" /></span>
              <h2>Email</h2>
              <a href={`mailto:${about.contactEmail}`}>{about.contactEmail}</a>
            </article>
            <article className="contact-detail">
              <span className="contact-icon"><Phone size={20} aria-hidden="true" /></span>
              <h2>Phone</h2>
              <a href={`tel:${phoneHref}`}>{about.contactPhone}</a>
            </article>
            <article className="contact-detail">
              <span className="contact-icon"><MapPin size={20} aria-hidden="true" /></span>
              <h2>Address</h2>
              <address>{about.contactAddress}</address>
            </article>
          </div>
        </div>
      </section>

      <section className="contact-next section-pad">
        <div className="page-shell contact-next-inner">
          <div>
            <p className="section-kicker font-mono">OUR WORK</p>
            <h2 className="font-serif">Learn more about the Association.</h2>
          </div>
          <Link className="button button-gold" href="/about">About Us <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
