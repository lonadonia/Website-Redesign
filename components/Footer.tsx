import Image from "next/image";
import { accountLinks, policyLinks, productionBase } from "@/lib/site-links";

const marketLinks = [
  { label: "CFDs", href: `${productionBase}/Cfds.html` },
  { label: "Currencies", href: `${productionBase}/Currencies.html` },
  { label: "Futures", href: `${productionBase}/Futures.html` },
  { label: "Indices", href: `${productionBase}/Indices.html` },
  { label: "Commodities", href: `${productionBase}/commodities.html` },
];

const companyLinks = [
  { label: "About Ellipsys", href: "/about", local: true },
  { label: "Our regulator", href: `${productionBase}/our-regulator.html` },
  { label: "Compliance", href: `${productionBase}/compliance.html` },
  { label: "Contact", href: `${productionBase}/contact-us.html` },
  { label: "Sitemap", href: `${productionBase}/sitemap.html` },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <section className="risk-panel" aria-labelledby="risk-title">
        <div className="container risk-panel__grid">
          <div>
            <p className="eyebrow">Please read carefully</p>
            <h2 id="risk-title">Risk warning</h2>
          </div>
          <div className="risk-panel__copy">
            <p>Trading derivative, securities or spot contracts may not be suitable for all investors. You may lose a substantial amount of money in a very short period of time. The amount you may lose is potentially unlimited and can exceed the amount you originally deposit with Ellipsys.</p>
            <p>Derivative or Spot trading is highly leveraged, with a relatively small amount of money used to take a position in assets having a much greater value. If you are uncomfortable with this level of risk, you should not trade these contracts.</p>
            <a href={`${productionBase}/Risk-Warning.html`}>Read the full risk disclosure <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <div className="container footer-main">
        <div className="footer-brand">
          <a href="/" aria-label="Ellipsys Financial Markets home">
            <Image src="/assets/ellipsys-logo-light.png" alt="Ellipsys Financial Markets" width={265} height={103} />
          </a>
          <p>Professional market access supported by technology, personalised service and regulatory oversight.</p>
          <a href="mailto:info@elpmarkets.com">info@elpmarkets.com</a>
          <nav className="footer-social" aria-label="Ellipsys social links">
            <a href="https://x.com/EllipsysTrade" aria-label="Ellipsys on X">X</a>
            <a href="https://www.linkedin.com/company/financial-financial-markets/" aria-label="Ellipsys on LinkedIn">in</a>
            <a href="https://www.instagram.com/ellipsys_finance/" aria-label="Ellipsys on Instagram (IG)">ig</a>
          </nav>
        </div>

        <div className="footer-links">
          <div>
            <h3>Company</h3>
            <ul>{companyLinks.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
          </div>
          <div>
            <h3>Markets</h3>
            <ul>{marketLinks.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
          </div>
          <div>
            <h3>Accounts</h3>
            <ul>
              <li><a href={accountLinks.demo}>Demo account</a></li>
              <li><a href={accountLinks.live}>Live account</a></li>
              <li><a href={accountLinks.fundManagement}>Fund management</a></li>
              <li><a href={accountLinks.login}>Client login</a></li>
            </ul>
          </div>
          <div>
            <h3>Policies</h3>
            <ul>{policyLinks.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
          </div>
        </div>
      </div>

      <div className="container jurisdiction">
        <h3>Jurisdictional restrictions</h3>
        <p>This website is not directed to residents of certain jurisdictions where such services may be contrary to any of the laws or regulations of that country. All who access this site are therefore responsible to comply with applicable laws and regulations in their country of residence. The information on this website is not intended for solicitation or invitation. Ellipsys Financial Markets does not offer its services to residents of countries black listed by the FATF such as Iran and North Korea.</p>
        <p>This website is owned by Ellipsys Financial Markets. Registered Office: CentrePoint, Lot 02, Floor 1, Trianon, Mauritius - 11324. Company No. 107134 Mauritius. FSC License Number: C111010125.</p>
      </div>

      <div className="container footer-bottom">
        <p>© {year} Ellipsys Financial Markets. All rights reserved.</p>
        <p>Prototype redesign · Regulatory and address details require final client review.</p>
      </div>
    </footer>
  );
}
