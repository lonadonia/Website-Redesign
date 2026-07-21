export const productionBase = "https://www.elpmarkets.com";

export const accountLinks = {
  demo: `${productionBase}/open-demo-account.html`,
  live: `${productionBase}/open-account.html`,
  fundManagement: `${productionBase}/Wealth-Management.html`,
  login: "https://my.elpmarkets.com/login",
};

export type NavItem = {
  label: string;
  href: string;
  local?: boolean;
  children?: Array<{ label: string; href: string; note?: string }>;
};

export const navItems: NavItem[] = [
  {
    label: "About",
    href: "/about",
    local: true,
    children: [
      { label: "About Ellipsys", href: "/about", note: "Legacy, service and principles" },
      { label: "Our regulator", href: `${productionBase}/our-regulator.html`, note: "FSC Mauritius context" },
      { label: "Compliance", href: `${productionBase}/compliance.html`, note: "Conduct and complaints" },
    ],
  },
  {
    label: "Markets",
    href: `${productionBase}/Product-Guide.html`,
    children: [
      { label: "CFDs", href: `${productionBase}/Cfds.html` },
      { label: "Currencies", href: `${productionBase}/Currencies.html` },
      { label: "Futures", href: `${productionBase}/Futures.html` },
      { label: "Indices", href: `${productionBase}/Indices.html` },
      { label: "Commodities", href: `${productionBase}/commodities.html` },
    ],
  },
  {
    label: "Platforms",
    href: `${productionBase}/trading-platform.html`,
    children: [
      { label: "Zen Trader", href: `${productionBase}/Zen-Trader.html`, note: "MetaTrader 5 access" },
      { label: "Zen Pro", href: `${productionBase}/trading-platform.html`, note: "Powered by VertexFX" },
    ],
  },
  {
    label: "Resources",
    href: `${productionBase}/market-insights.html`,
    children: [
      { label: "Market insights", href: `${productionBase}/market-insights.html` },
      { label: "Product guide", href: `${productionBase}/Product-Guide.html` },
      { label: "Trading tools", href: `${productionBase}/tools.html` },
      { label: "Market hours", href: `${productionBase}/market-hours.html` },
    ],
  },
  { label: "Contact", href: `${productionBase}/contact-us.html` },
];

export const policyLinks = [
  { label: "Risk disclosure", href: `${productionBase}/Risk-Warning.html` },
  { label: "Privacy policy", href: `${productionBase}/privacy-policy.html` },
  { label: "AML policy", href: `${productionBase}/Aml-Policy.html` },
  { label: "Execution terms", href: `${productionBase}/Execution-Terms.html` },
  { label: "Cookies", href: `${productionBase}/Cookies.html` },
  { label: "Disclaimer", href: `${productionBase}/Disclaimer.html` },
];
