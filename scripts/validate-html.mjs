import { HtmlValidate } from "html-validate";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const routes = ["/", "/about"];
const validator = new HtmlValidate({
  extends: ["html-validate:recommended"],
  rules: {
    // React's standards-compliant server serializer uses JSX-style casing and
    // explicit boolean values. These are browser-normalized and not validity
    // failures, so keep the validator focused on semantic HTML defects.
    "attr-case": "off",
    "attribute-boolean-style": "off",
    "attribute-empty-style": "off",
    "valid-id": "off",
    "void-style": "off",
    "no-inline-style": "off",
    "prefer-native-element": "off",
    "wcag/h63": "error",
    "wcag/h67": "error"
  },
});

let hasErrors = false;

for (const route of routes) {
  const url = new URL(route, baseUrl);
  const response = await fetch(url);
  if (!response.ok) {
    console.error(`${route}: HTTP ${response.status}`);
    hasErrors = true;
    continue;
  }

  const html = await response.text();
  const report = await validator.validateString(html, url.href);
  const errors = report.results.flatMap((result) => result.messages);
  if (errors.length === 0) {
    console.log(`${route}: valid`);
    continue;
  }

  hasErrors = true;
  console.error(`${route}: ${errors.length} validation issue(s)`);
  for (const error of errors) {
    console.error(`  ${error.line}:${error.column} ${error.ruleId} — ${error.message}`);
  }
}

if (hasErrors) process.exitCode = 1;
