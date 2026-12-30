import { catalog, ids, price, title, zar } from "./catalog";
type Choices = [number, string][];
type Group = [string, Choices];
export const bases: Choices = [
  [0, "Promote one offer"],
  [1, "Introduce my business"],
  [2, "Get enquiries online"],
  [3, "Showcase several services"],
  [4, "Sell products online"],
  [31, "Redesign my website"],
  [13, "Build a business system"],
  [30, "Launch a subscription app"],
];
const groups: Group[] = [
  [
    "Customers and sales",
    [
      [9, "Follow up on enquiries automatically"],
      [11, "Track customers and sales"],
      [23, "Generate quotations"],
      [24, "Connect WhatsApp workflows"],
      [10, "Answer questions with AI"],
      [27, "Give clients a private portal"],
    ],
  ],
  [
    "Bookings and operations",
    [
      [35, "Connect my existing booking tool"],
      [26, "Build a booking calendar"],
      [12, "Manage stock"],
      [28, "Manage staff and leave"],
      [29, "Track deliveries"],
      [25, "See business reports"],
    ],
  ],
  [
    "Marketing and support",
    [
      [7, "Run Google Search ads"],
      [8, "Run Facebook and Instagram ads"],
      [33, "Create a company profile"],
      [34, "Set up business email"],
      [38, "Set up a Google Business Profile"],
      [37, "Move my existing website"],
      [14, "Maintain my website monthly"],
    ],
  ],
];
export const options = (indexes: number[]): Choices =>
  indexes.map((i) => [i, title(i)]);
for (const group of ["Strategy", "Design", "Optimisation", "Optimization"]) {
  const choices = options(
    catalog.flatMap(([g], i) => (g === group ? [i] : [])),
  );
  if (choices.length) groups.push([group, choices]);
}
groups.push(["Site performance", options([36])]);
export const special = [
  "Mobile apps for iOS or Android",
  "Multiple branches or warehouses",
  "Connect to existing business software",
  "Advanced permissions or sensitive data",
  "Multiple languages or currencies",
  "Import existing customer records",
  "Custom payment gateway",
  "More than 20 products",
  "Something else to discuss",
];
const included: Record<number, number[]> = {
  4: [12],
  15: [7],
  16: [9],
  17: [7, 9],
  20: [7],
  21: [7, 8],
  5: [7],
  6: [8],
  18: [25, 9],
  26: [35],
  35: [26],
  39: [33, 71],
  40: [7, 8, 9, 33, 71],
  41: [12],
  42: [25, 27],
  76: [45],
  77: [33, 52, 71],
  78: [7, 8, 9, 33, 71],
  79: [12],
  80: [25, 27],
};
export function features(base: number): Group[] {
  const system = ids.includes(base);
  const source: Group[] = system
    ? [
        ...groups.slice(0, 2),
        ["Analysis and design", options([44, 48, 52, 54, 74])],
      ]
    : groups;
  return source.map(([label, items]) => [
    label,
    items.filter(
      ([id]) =>
        id !== base &&
        !included[base]?.includes(id) &&
        !(system && [14, 35, 37].includes(id)),
    ),
  ]);
}
export function toggle(selected: number[], id: number) {
  if (selected.includes(id)) return selected.filter((i) => i !== id);
  const next = selected.filter(
    (i) => !((i === 26 && id === 35) || (i === 35 && id === 26)),
  );
  return next.length >= 24 ? selected : [...next, id];
}
const bundles: [number, number[]][] = [
  [17, [3, 7, 9]],
  [16, [3, 9]],
  [15, [2, 7]],
  [20, [0, 7]],
  [21, [7, 8]],
];
export function estimate(
  base: number,
  selected: number[],
  extra: number,
  review: string[],
) {
  let list = [base, ...selected].filter((i) => i !== 14),
    saving = 0;
  const lines: [string, number][] = [];
  for (const [bundle, parts] of bundles) {
    const difference = parts.reduce((n, i) => n + price(i), 0) - price(bundle);
    if (parts.every((i) => list.includes(i)) && difference > 0) {
      saving += difference;
      list = list.filter((i) => !parts.includes(i));
      lines.push([title(bundle) + " bundle", price(bundle)]);
    }
  }
  lines.push(...list.map((i): [string, number] => [title(i), price(i)]));
  if (extra)
    lines.push([
      extra + " extra page" + (extra === 1 ? "" : "s"),
      extra * price(32),
    ]);
  const total = lines.reduce((n, [, p]) => n + p, 0);
  const monthly = selected.includes(14) ? price(14) : 0;
  const recurring = monthly ? zar(monthly) + " / month" : "None";
  const plan = {
    items: lines.map(([desc, p]) => ({ desc, price: p * 100, qty: 1 })),
    choices: [base, ...selected].map(title),
    review,
    monthly: monthly * 100,
  };
  const notice = review.length
    ? "Separate quote needed for " + review.join(", ") + "."
    : "";
  const summary = [
    "TECHAVEN · Custom project request",
    ...lines.map(([t, p]) => t + " — " + zar(p)),
    "Estimated once-off cost from " + zar(total),
    "Monthly care: " + recurring,
    "Selected: " + plan.choices.join(", "),
    notice,
    "Please confirm the final scope and price.",
  ]
    .filter(Boolean)
    .join("\n");
  return { plan, summary, notice, lines, total, recurring, saving };
}
export type Estimate = ReturnType<typeof estimate>;
