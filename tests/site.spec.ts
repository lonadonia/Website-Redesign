import { expect, test, type Page } from "@playwright/test";

function collectRuntimeErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

for (const route of ["/", "/about"]) {
  test(`${route} has sound page structure and no runtime failures`, async ({ page }) => {
    const errors = collectRuntimeErrors(page);
    const response = await page.goto(route, { waitUntil: "networkidle" });

    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("main#main-content")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("header")).toHaveCount(1);
    await expect(page.locator("footer")).toHaveCount(1);
    await expect(page.locator("a.skip-link")).toHaveAttribute("href", "#main-content");

    const overflow = await page.evaluate(() => ({
      client: document.documentElement.clientWidth,
      scroll: document.documentElement.scrollWidth,
    }));
    expect(overflow.scroll).toBeLessThanOrEqual(overflow.client + 1);

    const images = page.locator("img");
    for (let index = 0; index < await images.count(); index += 1) {
      await images.nth(index).scrollIntoViewIfNeeded();
    }
    await expect.poll(
      () => images.evaluateAll((items) => items
        .filter((image) => (image as HTMLImageElement).naturalWidth === 0)
        .map((image) => (image as HTMLImageElement).src)),
      { timeout: 8_000 },
    ).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("navigation works with keyboard-sized mobile controls", async ({ page }) => {
  const errors = collectRuntimeErrors(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });

  const toggle = page.getByRole("button", { name: "Open navigation" });
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Close navigation" }).first()).toHaveAttribute("aria-expanded", "true");

  const mobileNavigation = page.getByRole("navigation", { name: "Mobile navigation" });
  await mobileNavigation.locator("summary").filter({ hasText: "Markets" }).click();
  await expect(page.getByRole("link", { name: "Currencies" }).last()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeHidden();
  expect(errors).toEqual([]);
});

test("desktop dropdown can be opened without hover", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "networkidle" });
  const trigger = page.getByRole("button", { name: "Open About menu" });
  await expect(trigger).toBeVisible();
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("link", { name: "Our regulator" }).first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("callback form validates locally and never claims to submit", async ({ page }) => {
  await page.goto("/#callback", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Check callback request" }).click();

  await expect(page.getByText("Enter your first name.")).toBeVisible();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await expect(page.getByText("Consent is required before a callback can be requested.")).toBeVisible();

  await page.getByLabel("First name").fill("Amira");
  await page.getByLabel("Email address").fill("amira@example.com");
  await page.getByLabel("Phone number").fill("+230 5555 0199");
  await page.getByLabel("I would like to discuss").selectOption("corporate");
  await page.getByLabel(/I agree that Ellipsys may contact me/).check();
  await page.getByRole("button", { name: "Check callback request" }).click();

  await expect(page.getByRole("status")).toContainText("not sent");
  await expect(page.getByRole("status")).toContainText("no personal information was transmitted");
});

test("visible links do not use placeholder hash destinations", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const placeholderLinks = await page.locator("a").evaluateAll((links) => links
    .map((link) => link.getAttribute("href"))
    .filter((href) => href === "#" || href === ""));
  expect(placeholderLinks).toEqual([]);
});
