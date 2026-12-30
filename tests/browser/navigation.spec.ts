import { expect, test } from "@playwright/test";

test("desktop menus keep all links beside the preview", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 950 });
  await page.goto("/invoice-website");
  const nav = page.getByRole("navigation", { name: "Main" });
  const panel = nav.locator(".flyout");
  await expect(nav.getByRole("link")).toHaveText([
    "Home",
    "Products",
    "Industries",
    "Projects",
    "Pricing",
    "Build a quote",
    "Company",
  ]);
  for (const width of [1920, 1181]) {
    await page.setViewportSize({ width, height: 950 });
    for (const [name, count] of [
      ["Products", 8],
      ["Industries", 8],
    ] as const) {
      await nav.getByRole("link", { name, exact: true }).hover();
      const links = panel.getByRole("link");
      await expect(links).toHaveCount(count);
      if (name === "Products") {
        await expect(
          panel.getByRole("link", { name: "Business Systems" }),
        ).toHaveAttribute("href", "/systems");
        await expect(
          panel.getByRole("link", { name: "Solutions", exact: true }),
        ).toHaveAttribute("href", "/solutions");
      }
      await expect(panel.getByRole("group")).toBeVisible();
      const layout = await panel.evaluate((menu) => {
        const image = menu.querySelector(".gallery")!.getBoundingClientRect();
        return {
          fits: menu.getBoundingClientRect().right <= window.innerWidth,
          blocked: [...menu.querySelectorAll("a")]
            .filter(
              (a) =>
                a.scrollWidth > a.clientWidth ||
                a.getBoundingClientRect().right > image.left,
            )
            .map((a) => a.textContent),
        };
      });
      expect(layout).toEqual({ fits: true, blocked: [] });
      for (const link of await links.all()) {
        const label = await link.innerText();
        expect(label).not.toMatch(/[{}"]/);
        await link.hover();
        await expect(panel.getByRole("group")).toHaveAccessibleName(
          label + " photos",
        );
      }
      await links.last().focus();
      await page.keyboard.press("Escape");
      await expect(panel).toBeHidden();
    }
  }
});

test("industry links use two columns without arrows, then stack on phones", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1920, height: 950 });
  await page.goto("/");
  const sector = page.locator(".sector");
  await expect(sector.getByRole("link")).toHaveCount(8);
  const columns = () =>
    sector.evaluate(
      (el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
    );
  expect(await columns()).toBe(2);
  expect(
    await sector
      .locator("a")
      .first()
      .evaluate((el) => getComputedStyle(el, "::after").content),
  ).toBe("none");
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await columns()).toBe(1);
});
