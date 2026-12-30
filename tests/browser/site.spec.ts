import { test, expect } from "@playwright/test";
import routes from "../../src/data/routes.json";

test.beforeEach(async ({ page }) => {
  await page.route("https://api.frankfurter.dev/**", (r) => r.abort());
  await page.route("**/api/leads", (r) => r.abort());
});
test("all original routes, metadata, anchors and mobile widths", async ({
  page,
  request,
}) => {
  test.setTimeout(360000);
  await page.setViewportSize({ width: 390, height: 844 });
  const failures: string[] = [];
  page.on("pageerror", (e) => failures.push(page.url() + " " + e.message));
  const targets = new Map<string, string[]>();
  const links = new Set<string>();
  for (const [key, meta] of Object.entries(routes)) {
    const path = key === "index" ? "/" : "/" + key;
    const res = await request.get("/" + key + ".html", { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(new URL(res.headers().location, "http://localhost").pathname).toBe(
      path,
    );

    expect(
      (await page.goto(path, { waitUntil: "domcontentloaded" }))?.status(),
    ).toBe(200);
    await expect(page).toHaveTitle(meta.title);
    await expect(page.locator("meta[name=description]")).toHaveAttribute(
      "content",
      meta.description,
    );
    const result = await page.evaluate(() => ({
      ids: [...document.querySelectorAll("[id]")].map((x) => x.id),
      hrefs: [...document.links]
        .filter((a) => a.origin === location.origin)
        .map((a) => a.pathname + a.hash),
      width: document.documentElement.scrollWidth,
      headings: document.querySelectorAll("h1").length,
    }));
    targets.set(path, result.ids);
    result.hrefs.forEach((h) => links.add(h));
    if (result.width > 391 || result.headings !== 1)
      failures.push(
        path + " " + result.width + "px " + result.headings + " h1",
      );
  }
  for (const href of links) {
    const [path, id] = href.split("#");
    if (
      path != "/veldray" &&
      (!targets.has(path) || (id && !targets.get(path)?.includes(id)))
    )
      failures.push(href);
  }
  expect(failures).toEqual([]);
});
test("legacy links and the separate Veldray demo", async ({ page }) => {
  await page.goto("/premium.html");
  await expect(page).toHaveURL(/pricing#premium$/);
  await page.goto("/veldray.html");
  await expect(page).toHaveTitle(/Veldray/);
  await expect(page.locator("meta[name=robots]")).toHaveAttribute(
    "content",
    "noindex",
  );
});
test("responsive navigation, galleries, theme persistence and print", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle light" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("button", { name: "Toggle menu" }).click();
  await page.getByRole("button", { name: "Toggle Products" }).click();
  await page
    .getByRole("navigation", { name: "Main" })
    .getByText("Software engineering")
    .click();
  await page
    .locator("main")
    .getByRole("button", { name: "Next image" })
    .first()
    .click();
  await expect(page.locator("main .controls").first()).toContainText("2 / 3");
  await page.goto("/invoice-website");
  await page.getByRole("button", { name: "Card", exact: true }).click();
  await page.getByRole("button", { name: "Preview checkout" }).click();
  await expect(page.getByRole("dialog")).toContainText(
    "no payment will be taken",
  );
  await page.keyboard.press("Escape");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".payments")).toBeHidden();
});
test("pricing, saved exchange rates and filter", async ({ page }) => {
  await page.goto("/pricing");
  await page.getByLabel("Convert to").selectOption("MWK");
  await expect(page.locator(".fxout")).toContainText("Saved rate");
  await expect(page.locator(".fxout")).toContainText("3,000 MWK");
  await page.getByRole("button", { name: "Business Systems" }).click();
  await expect(page.locator("#services article")).toHaveCount(10);
});
test("estimator, printable preview and formal submission", async ({ page }) => {
  const downloads: string[] = [];
  page.on("download", (file) => downloads.push(file.suggestedFilename()));
  await page.goto("/builder.html?base=2");
  await page.getByRole("button", { name: /Run Google Search ads/ }).click();
  await expect(page.locator("#summary output")).toHaveText("R11,500");
  await page
    .getByRole("button", { name: /Maintain my website monthly/ })
    .click();
  await expect(page.locator("#summary")).toContainText("R599 / month");
  await page
    .getByRole("button", { name: "View estimate", exact: true })
    .click();
  const paper = page.locator(".paper");
  await expect(paper).toContainText("Customer acquisition bundle");
  await expect(paper.locator(".balance")).toContainText("R11,500");
  await expect(paper).toContainText("R599 / month");
  await expect(paper).toContainText("R300");
  await expect(page.getByText("Bank EFT")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Print or save PDF" }),
  ).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".payments")).toBeHidden();
  await expect(paper).toBeVisible();
  await page.emulateMedia({ media: "screen" });
  await page.getByRole("button", { name: "Edit estimate" }).click();
  await expect(page.locator("#summary output")).toHaveText("R11,500");
  expect(downloads).toEqual([]);
  let sent = "";
  await page.route("**/api/leads", (r) => {
    sent = r.request().postData() || "";
    return r.fulfill({ json: { saved: true, reference: "MOCK-123" } });
  });
  await page.getByText("Request a formal quote").click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Your name").fill("Example");
  await dialog.getByLabel("Email", { exact: true }).fill("example@example.org");
  await dialog.getByRole("checkbox").check();
  await dialog.getByText("Submit request").click();
  await expect(dialog).toContainText("MOCK-123");
  expect(JSON.parse(new URLSearchParams(sent).get("plan")!).monthly).toBe(
    59900,
  );
});
test("consultation prefill, retry and local quote", async ({ page }) => {
  await page.goto("/consultation.html?service=Custom%20project&brief=Test");
  await expect(page.locator("[name=service]")).toHaveValue("Custom project");
  await expect(page.locator("textarea")).toHaveValue("Test");
  await page.getByLabel("Full name").fill("Example");
  await page.getByLabel("Business email").fill("example@example.org");
  await page.getByRole("checkbox").check();
  await page.getByText("Request consultation", { exact: true }).click();
  await expect(page.locator("form [role=alert]")).toBeVisible();
  await page.route("**/api/leads", (r) => r.fulfill({ json: { saved: true } }));
  await page.getByText("Request consultation", { exact: true }).click();
  await expect(page.locator("main")).toContainText("Request received");
  await page.goto("/quote.html?p=14");
  await expect(page.locator("form")).toContainText("R599 monthly");
  await page.getByLabel("Name or business").fill("Sample");
  await page.getByLabel("Reply email").fill("sample@example.org");
  await page.locator("textarea").fill("Test");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByText("Review quote request").click();
  const paper = page.locator(".paper");
  await expect(paper).toContainText("Sample");
  await expect(paper).toContainText("sample@example.org");
  await expect(paper).toContainText("Test");
  await expect(paper.locator(".balance")).toContainText("Monthly care");
  await expect(paper.locator(".balance")).toContainText("R599");
  await expect(page.locator("main")).not.toContainText("Download");
  await expect(page.locator("main")).not.toContainText("Oakline");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
  await page.getByText("Edit request").click();
  await expect(page.locator("textarea")).toHaveValue("Test");
  await page.getByRole("combobox", { name: "Package" }).selectOption("");
  await page.getByText("Review quote request").click();
  await expect(paper.locator(".balance")).toContainText("To be confirmed");
});
