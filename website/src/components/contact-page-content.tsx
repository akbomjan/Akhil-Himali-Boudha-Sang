import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { getAboutContent } from "@/lib/about";

export async function ContactPageContent() {
  const about = await getAboutContent();
  const phoneHref = about.contactPhone.replace(/[^\d+]/g, "");

  return (
    <main id="main-content" className="contact-page">
      <section className="contact-hero page-shell" aria-labelledby="contact-title">
        <div>
          <p className="section-kicker font-mono">Contact</p>
          <h1 id="contact-title" className="font-serif text-balance">
            Get in Touch
          </h1>
        </div>
        <p className="contact-lead text-pretty">
          We welcome your questions, suggestions, partnership enquiries and messages. Please
          complete the form below, and our team will be happy to connect with you.
        </p>
      </section>

      <section className="contact-main page-shell" aria-label="Contact information and message form">
        <div className="contact-board">
          <aside className="contact-info-panel" aria-labelledby="contact-org-name">
            <div>
              <p className="contact-info-kicker font-mono">Direct Contact</p>
              <h2 id="contact-org-name" className="font-serif">
                {about.organization}
              </h2>
            </div>

            <ul className="contact-info-list">
              <li>
                <a className="contact-info-item" href={`mailto:${about.contactEmail}`}>
                  <span className="contact-info-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <span>
                    <span className="contact-info-label font-mono">Email</span>
                    <span className="contact-info-value">{about.contactEmail}</span>
                  </span>
                </a>
              </li>
              <li>
                <a className="contact-info-item" href={`tel:${phoneHref}`}>
                  <span className="contact-info-icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <span>
                    <span className="contact-info-label font-mono">Phone</span>
                    <span className="contact-info-value">{about.contactPhone}</span>
                  </span>
                </a>
              </li>
              <li>
                <div className="contact-info-item">
                  <span className="contact-info-icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <span>
                    <span className="contact-info-label font-mono">Address</span>
                    <address className="contact-info-value">{about.contactAddress}</address>
                  </span>
                </div>
              </li>
            </ul>
          </aside>

          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <h2 id="contact-form-title" className="font-serif">
                Send a Message
              </h2>
              <p>
                Fields marked with <span aria-hidden="true">*</span>{" "}
                <span className="sr-only">an asterisk</span>{" "}are required.
              </p>
            </div>

            <ContactForm
              contactEmail={about.contactEmail}
              contactPhone={about.contactPhone}
              phoneHref={phoneHref}
            />
          </div>
        </div>
      </section>

      <section className="contact-next section-pad" aria-labelledby="contact-next-title">
        <div className="page-shell contact-next-inner">
          <div>
            <p className="section-kicker font-mono">OUR WORK</p>
            <h2 id="contact-next-title" className="font-serif">
              Learn more about the Association.
            </h2>
          </div>
          <Link className="button button-gold" href="/about">
            About Us <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
