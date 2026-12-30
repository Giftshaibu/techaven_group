import fs from "node:fs";
import solar from "@iconify-json/solar/icons.json" with { type: "json" };
// Solar by 480 Design, CC BY 4.0. Extract just the used outline shapes.
const names = {
  Menu: "hamburger-menu",
  ChevronLeft: "alt-arrow-left",
  ChevronRight: "alt-arrow-right",
  ChevronDown: "alt-arrow-down",
  ArrowUp: "arrow-up",
  ArrowUpRight: "arrow-right-up",
  ExternalLink: "square-arrow-right-up",
  Plus: "add",
  FlaskConical: "flask",
  CodeXml: "code",
  PanelsTopLeft: "widget-2",
  Workflow: "diagram-up",
  ChartNoAxesCombined: "chart",
  BriefcaseBusiness: "case",
  Globe: "global",
  Calculator: "calculator",
  ShieldCheck: "shield-check",
  Phone: "phone",
  Mail: "letter",
  Sun: "sun",
  Moon: "moon",
  Close: "close",
  Users: "users-group-rounded",
  Boxes: "box",
  CalendarDays: "calendar",
};
const paths = Object.fromEntries(
  Object.entries(names).map(([key, id]) => {
    const icon = solar.icons[id + "-linear"];
    if (!icon) throw Error(id);
    return [key, icon.body];
  }),
);
fs.writeFileSync("src/data/icons.json", JSON.stringify(paths, null, 2));
