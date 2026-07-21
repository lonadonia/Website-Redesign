import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "reference/**",
    "playwright-report/**",
    "test-results/**",
    "lighthouse-reports/**",
    "screenshots/**",
  ]),
  {
    rules: {
      // Full-document navigation keeps the prototype hydration-free and maps
      // directly to conventional WordPress URLs in the production theme.
      "@next/next/no-html-link-for-pages": "off",
    },
  },
]);
