import rates from "../data/rates.json";
export type Rate = (typeof rates)[number];
export const pricingCodes = [
  "ZAR",
  "USD",
  "GBP",
  "EUR",
  "AED",
  "AUD",
  "CAD",
  "MWK",
];
export const estimateCodes = [
  "ZAR",
  ...rates
    .map((r) => r.quote)
    .filter(
      (c) =>
        Intl.supportedValuesOf("currency").includes(c) &&
        c !== "MWK" &&
        !c.startsWith("X"),
    ),
];
export function conversion(code: string, rows: Rate[]) {
  const source = code === "MWK" ? "USD" : code;
  const fallback = rates.find((r) => r.quote === source);
  const live = rows.find(
    (r) =>
      r.base === "ZAR" &&
      r.quote === source &&
      Number.isFinite(r.rate) &&
      r.rate > 0 &&
      r.date >= (fallback?.date ?? ""),
  );
  const row = live || fallback;
  const rate =
    code === "ZAR" ? 1 : (row?.rate ?? 0) * (code === "MWK" ? 3000 : 1);
  const fmt = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: code,
    currencyDisplay: "code",
  });
  return {
    rate,
    saved: !live,
    date: row?.date,
    format: (n: number) => fmt.format(rate * n),
  };
}
