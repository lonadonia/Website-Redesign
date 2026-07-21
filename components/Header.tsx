import Image from "next/image";
import { Icon } from "@/components/Icons";
import { accountLinks, navItems, productionBase, type NavItem } from "@/lib/site-links";

function NavAnchor({ item, className }: { item: NavItem; className?: string }) {
  return <a href={item.href} className={className}>{item.label}</a>;
}

export function Header() {
  return (
    <div className="site-chrome" data-site-chrome>
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <a href={`${productionBase}/fsc-regulation.html`} className="utility-bar__regulation">
            <Icon name="shield" />
            <span>Licensed &amp; regulated by FSC Mauritius</span>
            <strong>Licence C111010125</strong>
          </a>
          <nav className="utility-bar__links" aria-label="Utility links">
            <a href="mailto:info@elpmarkets.com">info@elpmarkets.com</a>
            <a href={accountLinks.login}>Client login <Icon name="arrow" /></a>
          </nav>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <a href="/" className="brand-link" aria-label="Ellipsys Financial Markets home">
            <Image
              src="/assets/ellipsys-logo-light.png"
              alt="Ellipsys Financial Markets"
              width={265}
              height={103}
              priority
            />
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => {
              if (!item.children) return <NavAnchor key={item.label} item={item} />;

              return (
                <div className="desktop-nav__group" key={item.label}>
                  <span className="desktop-nav__primary">
                    <NavAnchor item={item} />
                    <button
                      type="button"
                      aria-label={`Open ${item.label} menu`}
                      aria-expanded="false"
                      data-dropdown-trigger
                    >
                      <Icon name="arrow" />
                    </button>
                  </span>
                  <div className="desktop-nav__dropdown">
                    <p>{item.label}</p>
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a href={child.href}>
                            <span>{child.label}</span>
                            {child.note ? <small>{child.note}</small> : null}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="site-header__actions">
            <a className="button button--small button--ghost" href={accountLinks.demo}>Demo account</a>
            <a className="button button--small button--gold" href={accountLinks.live}>Open live account</a>
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded="false"
            aria-controls="mobile-navigation"
            aria-label="Open navigation"
            data-mobile-toggle
          >
            <span className="mobile-menu-toggle__open"><Icon name="menu" /></span>
            <span className="mobile-menu-toggle__close"><Icon name="x" /></span>
          </button>
        </div>
      </header>

      <button
        className="mobile-nav-backdrop"
        type="button"
        aria-label="Close navigation"
        data-mobile-backdrop
        hidden
      />
      <div className="mobile-nav" id="mobile-navigation" hidden>
        <nav aria-label="Mobile navigation">
          {navItems.map((item) => item.children ? (
            <details key={item.label}>
              <summary>{item.label}<span aria-hidden="true">+</span></summary>
              <div className="mobile-nav__subnav">
                {item.children.map((child) => <a key={child.label} href={child.href}>{child.label}</a>)}
              </div>
            </details>
          ) : (
            <NavAnchor key={item.label} item={item} className="mobile-nav__direct" />
          ))}
        </nav>
        <div className="mobile-nav__actions">
          <a className="button button--ghost" href={accountLinks.demo}>Open demo account</a>
          <a className="button button--gold" href={accountLinks.live}>Open live account</a>
        </div>
        <div className="mobile-nav__meta">
          <a href={accountLinks.login}>Client login</a>
          <a href="mailto:info@elpmarkets.com">info@elpmarkets.com</a>
        </div>
      </div>
    </div>
  );
}
