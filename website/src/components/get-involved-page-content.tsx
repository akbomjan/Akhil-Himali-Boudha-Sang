import {
  Handshake,
  Landmark,
  Lightbulb,
  Users,
} from "lucide-react";
import { Content } from "v0-cms/react";
import { getAboutContent } from "@/lib/about";
import { getGetInvolvedContent } from "@/lib/get-involved";

export async function GetInvolvedPageContent() {
  const [involved, about] = await Promise.all([
    getGetInvolvedContent(),
    getAboutContent(),
  ]);

  const ways = [
    {
      title: involved.partnershipTitle,
      description: involved.partnershipDescription,
      icon: Handshake,
    },
    {
      title: involved.knowledgeTitle,
      description: involved.knowledgeDescription,
      icon: Lightbulb,
    },
    {
      title: involved.communityTitle,
      description: involved.communityDescription,
      icon: Users,
    },
    {
      title: involved.cultureTitle,
      description: involved.cultureDescription,
      icon: Landmark,
    },
  ];

  return (
    <main id="main-content" className="involved-page">
      <header className="page-intro page-shell">
        <div className="page-intro-inner">
          <p className="section-kicker font-mono">GET INVOLVED</p>
          <h1 className="font-serif text-balance">{involved.title}</h1>
          <p className="page-intro-subtitle font-serif text-balance">{involved.subtitle}</p>
          <Content markdown={involved.intro} className="page-intro-lead" />
        </div>
      </header>

      <section className="ways-section section-pad" aria-labelledby="ways-title">
        <div className="page-shell">
          <div className="section-heading-row">
            <div>
              <p className="section-kicker font-mono">WAYS TO CONNECT</p>
              <h2 id="ways-title" className="font-serif text-balance">{involved.waysHeading}</h2>
            </div>
          </div>
          <div className="ways-grid">
            {ways.map((way) => {
              const Icon = way.icon;

              return (
                <article className="way-card" key={way.title}>
                  <span className="way-icon">
                    <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{way.title}</h3>
                    <p>{way.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="involved-section" aria-labelledby="involved-closing-title">
        <div className="page-shell involved-inner">
          <div className="involved-copy">
            <h2 id="involved-closing-title" className="font-serif text-balance">{involved.closingHeading}</h2>
            <p>{involved.closingBody}</p>
          </div>
          <aside className="involved-contact" aria-label="Contact email">
            <p className="involved-contact-label font-mono">Email</p>
            <p className="involved-email">
              <a href={`mailto:${about.contactEmail}`}>{about.contactEmail}</a>
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}
