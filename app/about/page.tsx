import type { Metadata } from "next";
import Image from "next/image";
import { Icon, type IconName } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";
import { accountLinks, productionBase } from "@/lib/site-links";

export const metadata: Metadata = {
  title: "About Ellipsys",
  description: "Learn how Ellipsys Financial Markets combines professional market access, trading technology, personalised service and FSC Mauritius regulation.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Ellipsys Financial Markets",
    description: "Legacy, client-oriented service and modern market access.",
    url: "/about",
  },
};

const principles: Array<{ icon: IconName; title: string; text: string }> = [
  { icon: "shield", title: "Professional conduct", text: "A strict code of ethics and established market practices shape the way Ellipsys describes its service." },
  { icon: "users", title: "Client orientation", text: "Technology is paired with personalised service so account and platform support remains human." },
  { icon: "compass", title: "Clear communication", text: "Complex market information should be presented with care, context and understandable next steps." },
  { icon: "layers", title: "Operational discipline", text: "Regulation, policies and responsible risk communication are treated as part of the experience, not fine print." },
];

export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="inner-hero" aria-labelledby="about-title">
        <div className="inner-hero__grid" aria-hidden="true" />
        <div className="container inner-hero__content">
          <nav aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">About</span></nav>
          <p className="eyebrow eyebrow--gold">About Ellipsys</p>
          <h1 id="about-title">A considered link to <em>global financial markets.</em></h1>
          <p>Market-access technology and personalised service, guided by professional conduct and FSC Mauritius regulation.</p>
        </div>
        <div className="inner-hero__marker" aria-hidden="true"><span>ELP</span><small>Market access</small></div>
      </section>

      <section className="about-intro section" aria-labelledby="about-ellipsys-title">
        <div className="container about-intro__grid">
          <div>
            <SectionHeading
              eyebrow="The Ellipsys approach"
              title={<span id="about-ellipsys-title">Experience expressed through service.</span>}
            />
          </div>
          <div className="about-intro__copy">
            <p className="about-intro__lead">Ellipsys provides new, retail and corporate clients with online access to global currencies, commodities and other supported financial markets.</p>
            <p>The business is run by industry professionals who combine trading technology with customised client service. Its published approach emphasises ethical conduct, established market practices and resources that help clients make informed trading decisions.</p>
            <p>The Zen trading platforms provide the route to market access, while personalised support helps clients navigate accounts, tools and platform options.</p>
          </div>
          <aside className="about-facts" aria-label="Ellipsys at a glance">
            <div><span>Regulation</span><strong>FSC Mauritius</strong></div>
            <div><span>Market access</span><strong>Zen platforms</strong></div>
            <div><span>Service model</span><strong>Client-oriented</strong></div>
          </aside>
        </div>
      </section>

      <section className="service-philosophy section section--paper" aria-labelledby="service-title">
        <div className="container service-philosophy__grid">
          <div className="service-philosophy__visual" aria-hidden="true">
            <span className="service-philosophy__axis service-philosophy__axis--x" />
            <span className="service-philosophy__axis service-philosophy__axis--y" />
            <div className="service-philosophy__orbit"><span /></div>
            <div className="service-philosophy__word"><small>Client</small><strong>Service</strong><small>Market</small></div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Technology with a human centre"
              title={<span id="service-title">Modern access. Personal support.</span>}
              description={<p>Technology is a major part of Ellipsys&apos; proposition, but it is not presented as a substitute for service.</p>}
            />
            <div className="service-points">
              <div><span>01</span><p><strong>Access</strong> to supported global markets through online trading platforms.</p></div>
              <div><span>02</span><p><strong>Resources</strong> for research, product information and trading decisions.</p></div>
              <div><span>03</span><p><strong>Support</strong> shaped around client, account and platform requirements.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="regulation-section section" aria-labelledby="regulation-title">
        <div className="container regulation-section__grid">
          <div className="regulation-card">
            <Image src="/assets/fsc-mauritius.png" alt="Financial Services Commission Mauritius" width={200} height={79} />
            <span className="regulation-card__rule" aria-hidden="true" />
            <p>Licence number</p>
            <strong>C111010125</strong>
          </div>
          <div>
            <SectionHeading
              eyebrow="Regulation and compliance"
              title={<span id="regulation-title">Trust requires visible governance.</span>}
              description={<>
                <p>Ellipsys Financial Markets is licensed and regulated by the Financial Services Commission, Mauritius.</p>
                <p>The current site also describes conduct, confidentiality, conflicts-of-interest and complaints procedures. These materials should remain easy to find as the website expands.</p>
              </>}
            />
            <div className="regulation-section__links">
              <a className="button button--outline" href={`${productionBase}/our-regulator.html`}>Our regulator <Icon name="arrow" /></a>
              <a className="text-link" href={`${productionBase}/compliance.html`}>Read compliance information</a>
            </div>
          </div>
        </div>
      </section>

      <section className="principles section section--ink" aria-labelledby="principles-title">
        <div className="container">
          <SectionHeading
            eyebrow="Operating principles"
            tone="dark"
            title={<span id="principles-title">A disciplined foundation for every interaction.</span>}
            description={<p>These principles translate the company&apos;s existing service and compliance themes into a reusable inner-page system.</p>}
          />
          <div className="principle-list">
            {principles.map((principle, index) => (
              <article key={principle.title}>
                <span>0{index + 1}</span>
                <Icon name={principle.icon} />
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta section" aria-labelledby="about-cta-title">
        <div className="container about-cta__inner">
          <div>
            <p className="eyebrow">Your next step</p>
            <h2 id="about-cta-title">Choose the account route that fits your context.</h2>
          </div>
          <div className="about-cta__actions">
            <a className="button button--gold" href={accountLinks.live}>Open live account <Icon name="arrow" /></a>
            <a className="button button--outline" href={accountLinks.demo}>Try a demo account</a>
            <a className="text-link" href="/#callback">Request a callback</a>
          </div>
        </div>
      </section>
    </main>
  );
}
