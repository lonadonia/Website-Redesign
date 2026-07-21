import type { Metadata } from "next";
import Image from "next/image";
import { CallbackForm } from "@/components/CallbackForm";
import { Icon, type IconName } from "@/components/Icons";
import { MarketGraphic } from "@/components/MarketGraphic";
import { SectionHeading } from "@/components/SectionHeading";
import { TestimonialSection } from "@/components/TestimonialSection";
import { accountLinks, productionBase } from "@/lib/site-links";

export const metadata: Metadata = {
  title: "Institutional Legacy. Modern Market Access.",
  description: "Professional access to global currencies, commodities and derivatives markets through Ellipsys Financial Markets, supported by Zen platforms and FSC Mauritius regulation.",
  alternates: { canonical: "/" },
};

const trustItems: Array<{ icon: IconName; title: string; text: string }> = [
  { icon: "shield", title: "FSC Mauritius", text: "Licensed and regulated · C111010125" },
  { icon: "globe", title: "Global markets", text: "Currencies, commodities and derivatives" },
  { icon: "users", title: "Client-oriented", text: "Personalised service and relationship support" },
  { icon: "devices", title: "Zen platforms", text: "Multiple routes to market access" },
];

const markets = [
  { number: "01", name: "CFDs", description: "Contract-based access across supported underlying markets.", href: `${productionBase}/Cfds.html` },
  { number: "02", name: "Currencies", description: "Access to major and minor foreign-exchange markets.", href: `${productionBase}/Currencies.html` },
  { number: "03", name: "Futures", description: "Explore futures products, terms and contract specifications.", href: `${productionBase}/Futures.html` },
  { number: "04", name: "Indices", description: "Market access linked to established equity benchmarks.", href: `${productionBase}/Indices.html` },
  { number: "05", name: "Commodities", description: "Supported metal, energy and commodity markets.", href: `${productionBase}/commodities.html` },
];

const reasons: Array<{ icon: IconName; title: string; text: string }> = [
  { icon: "chart", title: "Technology and execution", text: "Trading infrastructure focused on responsive market access and clear order handling." },
  { icon: "shield", title: "Client-fund framework", text: "Segregated client account handling described by Ellipsys as aligned with FSC regulations." },
  { icon: "headset", title: "Relationship-led support", text: "Support for account, platform and market-research needs across the client journey." },
  { icon: "layers", title: "Account flexibility", text: "Demo and live pathways, multiple platforms and MAM capability where applicable." },
];

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="hero" aria-labelledby="home-title">
        <div className="hero__grid-lines" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="eyebrow eyebrow--gold">Ellipsys Financial Markets</p>
            <h1 id="home-title">Institutional legacy.<br /><em>Modern market access.</em></h1>
            <p className="hero__lead">Professional access to currencies, commodities and derivatives markets—supported by Zen trading platforms, personalised service and FSC Mauritius regulation.</p>
            <div className="hero__actions">
              <a className="button button--gold" href={accountLinks.live}>Open live account <Icon name="arrow" /></a>
              <a className="button button--ghost" href={accountLinks.demo}>Open demo account</a>
            </div>
            <div className="hero__regulation">
              <Icon name="shield" />
              <span><strong>Regulated market access</strong>Licence No. C111010125</span>
            </div>
          </div>
          <MarketGraphic />
        </div>
      </section>

      <section className="trust-rail" aria-labelledby="trust-heading">
        <h2 id="trust-heading" className="visually-hidden">Ellipsys trust signals</h2>
        <div className="container trust-rail__grid">
          {trustItems.map((item) => (
            <div key={item.title} className="trust-item">
              <Icon name={item.icon} />
              <span><strong>{item.title}</strong><small>{item.text}</small></span>
            </div>
          ))}
        </div>
      </section>

      <section className="legacy section" aria-labelledby="legacy-title">
        <div className="container legacy__grid">
          <SectionHeading
            eyebrow="Established perspective"
            title={<span id="legacy-title">Market access built around the client.</span>}
            description={<p>Ellipsys is run by industry professionals who combine trading technology with customised client service, ethical conduct and established market practices.</p>}
          />
          <div className="legacy__statement">
            <p>“A trusted destination for traders worldwide” is more than a headline. It requires clear account choices, dependable support, transparent policies and visible regulatory context at every step.</p>
            <a className="text-link" href="/about">Discover Ellipsys <Icon name="arrow" /></a>
          </div>
          <div className="legacy__regulator">
            <Image src="/assets/fsc-mauritius.png" alt="Financial Services Commission Mauritius" width={200} height={79} />
            <div>
              <span>Regulatory context</span>
              <p>Ellipsys Financial Markets is licensed and regulated by the Financial Services Commission, Mauritius.</p>
              <a href={`${productionBase}/our-regulator.html`}>View regulatory information <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="pathways section section--paper" aria-labelledby="pathways-title">
        <div className="container">
          <SectionHeading
            eyebrow="Choose your pathway"
            title={<span id="pathways-title">Start with the route that fits your needs.</span>}
            description={<p>Account and service options are separated clearly so visitors can understand the next step without navigating a sales funnel.</p>}
          />
          <div className="pathway-grid">
            <article className="pathway pathway--demo">
              <span className="pathway__number">01</span>
              <Icon name="compass" />
              <p className="eyebrow">New to trading</p>
              <h3>Explore in a demo environment.</h3>
              <p>Use demo practice, training and market-research support to become familiar with the platform before considering a live account.</p>
              <a className="button button--outline" href={accountLinks.demo}>Open demo account <Icon name="arrow" /></a>
            </article>
            <article className="pathway pathway--live">
              <span className="pathway__number">02</span>
              <Icon name="building" />
              <p className="eyebrow eyebrow--gold">Retail &amp; corporate</p>
              <h3>Open a live account with relationship support.</h3>
              <p>Access live-account options with competitive spreads, market research, MAM capability and a dedicated relationship contact as described by Ellipsys.</p>
              <a className="button button--gold" href={accountLinks.live}>Explore live accounts <Icon name="arrow" /></a>
            </article>
          </div>
          <article className="fund-band">
            <div>
              <span className="fund-band__number">03</span>
              <p className="eyebrow">Additional service</p>
              <h3>Fund management</h3>
            </div>
            <p>Review Ellipsys&apos; existing fund-management information, service context and account route before making an enquiry.</p>
            <a className="text-link" href={accountLinks.fundManagement}>Explore fund management <Icon name="arrow" /></a>
          </article>
        </div>
      </section>

      <section className="markets section" aria-labelledby="markets-title">
        <div className="container markets__layout">
          <div className="markets__intro">
            <SectionHeading
              eyebrow="Products and market access"
              title={<span id="markets-title">A considered view of global markets.</span>}
              description={<p>Explore supported products through clear, durable content—not an ornamental live ticker.</p>}
            />
            <div className="institutional-note">
              <Icon name="globe" />
              <div>
                <h3>Institutional services</h3>
                <p>Liquidity and white-label information remains available for appropriate organisations.</p>
                <a href={`${productionBase}/Liquidity.html`}>Liquidity</a>
                <a href={`${productionBase}/White-Labels.html`}>White labels</a>
              </div>
            </div>
          </div>
          <ol className="market-list">
            {markets.map((market) => (
              <li key={market.name}>
                <a href={market.href}>
                  <span className="market-list__number">{market.number}</span>
                  <strong>{market.name}</strong>
                  <span>{market.description}</span>
                  <Icon name="arrow" />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="platforms section" aria-labelledby="platforms-title">
        <div className="container platforms__grid">
          <div className="platforms__visual">
            <div className="platforms__visual-grid" aria-hidden="true" />
            <Image
              src="/assets/zen-platform-devices.webp"
              alt="Zen Pro trading platform shown on desktop and mobile devices"
              width={800}
              height={650}
              sizes="(max-width: 800px) 92vw, 50vw"
            />
            <span>Desktop · Mobile · Platform access</span>
          </div>
          <div className="platforms__content">
            <SectionHeading
              eyebrow="Zen trading platforms"
              tone="dark"
              title={<span id="platforms-title">Technology that keeps market access within reach.</span>}
              description={<p>Choose the platform route appropriate to your account, workflow and supported device.</p>}
            />
            <div className="platform-option">
              <Image src="/assets/zen-trader.png" alt="Zen Trader" width={200} height={70} />
              <p>Ellipsys&apos; MetaTrader 5 offering, described for PC, smartphone, tablet and web-platform access.</p>
              <a href={`${productionBase}/Zen-Trader.html`}>Explore Zen Trader <span aria-hidden="true">→</span></a>
            </div>
            <div className="platform-option">
              <Image src="/assets/zen-pro.png" alt="Zen Pro" width={200} height={70} />
              <p>A VertexFX Trader dealing and order-management system with charting, history and portfolio tools.</p>
              <a href={`${productionBase}/trading-platform.html`}>Explore Zen Pro <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="reasons section section--paper" aria-labelledby="reasons-title">
        <div className="container">
          <SectionHeading
            eyebrow="Why Ellipsys"
            title={<span id="reasons-title">Professional service, made tangible.</span>}
            description={<p>The strongest reasons to choose Ellipsys are practical: regulation, support, account flexibility and market-access technology.</p>}
          />
          <div className="reason-list">
            {reasons.map((reason, index) => (
              <article key={reason.title}>
                <span className="reason-list__index">0{index + 1}</span>
                <Icon name={reason.icon} />
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="journey section" aria-labelledby="journey-title">
        <div className="container">
          <SectionHeading
            eyebrow="A clear next step"
            title={<span id="journey-title">From application to market access.</span>}
            description={<p>The route is simple to understand. Eligibility, account approval and trading risk still require careful consideration.</p>}
          />
          <ol className="journey__steps">
            <li><span>01</span><div><h3>Apply</h3><p>Complete the online account application and provide the required information.</p></div></li>
            <li><span>02</span><div><h3>Fund</h3><p>Use the funding route made available for an approved live account.</p></div></li>
            <li><span>03</span><div><h3>Trade</h3><p>Access the selected platform. Trading leveraged products involves substantial risk.</p></div></li>
          </ol>
          <div className="journey__actions">
            <a className="button button--gold" href={accountLinks.live}>Start live application <Icon name="arrow" /></a>
            <a className="text-link" href={`${productionBase}/Risk-Warning.html`}>Read the risk disclosure</a>
          </div>
        </div>
      </section>

      <TestimonialSection />

      <section id="callback" className="contact-section section" aria-labelledby="callback-title">
        <div className="container contact-section__grid">
          <div className="contact-section__intro">
            <p className="eyebrow eyebrow--gold">Speak with Ellipsys</p>
            <h2 id="callback-title">Request a considered conversation.</h2>
            <p>Tell the team what you would like to discuss. In the production website, this form should connect to a client-approved secure endpoint.</p>
            <div className="contact-section__direct">
              <span>Email</span>
              <a href="mailto:info@elpmarkets.com">info@elpmarkets.com</a>
            </div>
          </div>
          <CallbackForm />
        </div>
      </section>
    </main>
  );
}
