import type { SVGProps } from "react";

export type IconName =
  | "arrow"
  | "building"
  | "chart"
  | "check"
  | "compass"
  | "devices"
  | "globe"
  | "headset"
  | "layers"
  | "menu"
  | "shield"
  | "users"
  | "x";

type IconProps = SVGProps<SVGSVGElement> & { name: IconName };

export function Icon({ name, ...props }: IconProps) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };

  switch (name) {
    case "arrow":
      return <svg {...common}><path d="M5 12h14M14 7l5 5-5 5" /></svg>;
    case "building":
      return <svg {...common}><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M8 11h.01M12 11h.01M16 11h.01" /></svg>;
    case "chart":
      return <svg {...common}><path d="M4 19V5M4 19h16M7 15l4-5 3 3 5-7" /><path d="M16 6h3v3" /></svg>;
    case "check":
      return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>;
    case "compass":
      return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></svg>;
    case "devices":
      return <svg {...common}><rect x="3" y="4" width="14" height="11" rx="1.5" /><path d="M8 20h4M10 15v5" /><rect x="16" y="9" width="5" height="10" rx="1" /></svg>;
    case "globe":
      return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.3 2.5 3.5 5.5 3.5 9S14.3 18.5 12 21M12 3C9.7 5.5 8.5 8.5 8.5 12s1.2 6.5 3.5 9" /></svg>;
    case "headset":
      return <svg {...common}><path d="M4 14v-2a8 8 0 0 1 16 0v2M5 14h3v6H6a2 2 0 0 1-2-2v-2a2 2 0 0 1 1-2ZM19 14h-3v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-1-2ZM16 20c-.7 1-1.7 1.5-3 1.5" /></svg>;
    case "layers":
      return <svg {...common}><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></svg>;
    case "menu":
      return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
    case "shield":
      return <svg {...common}><path d="M12 3 5 6v5c0 4.5 2.6 8.1 7 10 4.4-1.9 7-5.5 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-5" /></svg>;
    case "users":
      return <svg {...common}><circle cx="9" cy="8" r="3" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.7M16.5 14a5 5 0 0 1 4 5" /></svg>;
    case "x":
      return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  }
}
