import { expect, test } from "vitest";
import { catalog, ids, eligible } from "../../src/lib/catalog";
import { estimate, features, toggle } from "../../src/lib/estimate";
import { conversion } from "../../src/lib/currency";
import fallback from "../../src/data/rates.json";

test("preserves catalogue IDs and excludes add-ons as starting packages", () => {
  expect(catalog).toHaveLength(82);
  expect(ids).toHaveLength(10);
  expect([14, 32, 82, -1].some(eligible)).toBe(false);
  expect(estimate(2, [], 0, []).total).toBe(6900);
});
test("applies one bundle, charges extra pages and isolates recurring care", () => {
  const result = estimate(2, [7, 14], 2, ["Migration"]);
  expect(result.total).toBe(13000);
  expect(result.saving).toBe(300);
  expect(result.plan.monthly).toBe(59900);
  expect(result.plan.items.map((i) => i.price)).toEqual([1150000, 150000]);
  expect(result.summary).toContain("Separate quote needed for Migration");
  expect(estimate(3, [9], 0, []).total).toBe(17900);
});
test("filters included options, mutually exclusive calendar and extra limit", () => {
  const choices = (base: number) =>
    features(base).flatMap(([, items]) => items.map(([id]) => id));
  expect(choices(4)).not.toContain(12);
  expect(choices(11)).not.toContain(14);
  expect(toggle([26], 35)).toEqual([35]);
  expect(toggle([35], 26)).toEqual([26]);
  expect(
    toggle(
      Array.from({ length: 24 }, (_, i) => i),
      50,
    ),
  ).toHaveLength(24);
});
test("uses valid live conversions, otherwise dated local rates", () => {
  const usd = fallback.find((r) => r.quote === "USD")!;
  expect(conversion("USD", [{ ...usd, rate: -1 }]).rate).toBe(usd.rate);
  expect(conversion("MWK", []).rate).toBeCloseTo(usd.rate * 3000);
  expect(conversion("USD", [{ ...usd, rate: 0.09 }]).rate).toBe(0.09);
  expect(conversion("ZAR", []).rate).toBe(1);
});
