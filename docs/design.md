# TECHAVEN GROUP design system

## Source and intent

Adapted from `techaven web frontend/techaven_version1/TECHAVEN_DESIGN_LANGUAGE.md` (identical in techaven_t05a), the companion `TECHAVEN_CLAUDE_CODEX_WORKFLOW/design/TECHAVEN_DESIGN_ENFORCEMENT.md` and the reference frontend's dark tokens. The sister project is reference material only. All assets required to run Group belong in this repository.

For a South African business owner, lead with the **service or outcome**, then the **scope and price**, then evidence and a clear next action. Use South African English. Distinguish live client work, fictional demos and indicative estimates. Keep approved claims, ZAR prices, contact details and exclusions visible. Avoid fabricated testimonials, metrics and marketplace controls.

## Colour and component tokens

Define values once in globals.css. Tailwind's inline theme exposes semantic variables to shadcn/ui. Use semantic classes such as `bg-primary text-primary-foreground` in components.

| Role | Light | Dark |
| --- | --- | --- |
| background | neutral-050 #FAFAFA | ink-900 #050526 |
| foreground | ink-800 #11123A | #FAFAFA |
| card and popover | surface #FFFFFF | ink-800 #11123A |
| primary and ring | brand-500 #404DFE | brand-300 #737DFF |
| primary-foreground | white | ink-900 |
| hover / pressed | brand-700 #303194 / brand-800 #0A1279 | brand-100 #D8DAFF / white |
| selected | brand-100 #D8DAFF | brand-800 #0A1279 |
| divider | neutral-200 #EDEDED | translucent white |
| disabled | neutral-400 #C4C5C4 | muted foreground |

Use #EFF5FB for information, #EEFAF6 for success and #FCECEF for errors with legible dark text and explicit labels. Reserve #FFC120 for ratings. Avoid decorative gradients, glowing controls, persistent focus shadows, heavy cards and excessive purple fills. Switch logos for dark backgrounds. Honour the system at first visit and persist explicit choices in `techaven-theme`. Print on white.

## Typography and layout

- Use Public Sans throughout. Keep the entire homepage headline uniform in font, weight, spacing and colour. Use sentence case and tabular prices.
- Hero 44–56px desktop, 30–38px mobile, with up to 72px for the homepage display. Section titles 28–36px and 22–28px. Body 15–16px desktop and 14–16px mobile with 1.5 line height. Prices 20–28px desktop and 18–24px mobile. Keep reading lines close to 65 characters.
- Use 4px intervals. Gutters are 16px mobile, 24px tablet and 32–48px desktop. Standard content fits 1280–1360px within a 1440px canvas. Collapse multi-column sections in reading order. Avoid double gutters.
- Use existing project logos and editorial photography. The editorial JPEGs are four-image sheets. Display one quadrant at a time with background-size 200% 200%. Keep descriptive labels for meaningful crops.
- Start the header with Home, Products and Industries. Group Business Systems, TECHAVEN Billing and Solutions under Products, with the five service links below Solutions. Use desktop previews and a touch menu on compact displays. Footer groups solution, industry, premium and company links. Keep quote, contact and theme actions discoverable.

The homepage industry list uses two columns, a 36px gutter, 20px regular text, thin bottom borders and blue hover text. At 720px and below, stack links in one column. Omit decorative arrows.

## Interaction rules

- Use a single solid primary action per group and quiet links for exploration. Use 8px buttons, 8–12px inputs, 12–16px image stages and 4–6px status labels. Reserve elevation for temporary surfaces.
- Keep equal peer controls aligned. Display selected, loading, disabled, success and error states with text or shape as well as colour. Pricing comparisons show the scope, ZAR price and clear destination. Estimator totals separate recurring fees and review items.
- Use the bundled Solar Linear set through the shared icon component. Label icon-only buttons. Preserve keyboard navigation, skip link, visible focus, labelled fields, dialog focus return, live totals and descriptive links. Aim for WCAG 2.2 AA, 4.5:1 body text, 3:1 large text and meaningful controls, and 44px touch targets.
- Hover transitions take 120–180ms. Keep menu transitions below 220ms and dialogs below 320ms. Respect reduced motion. Check both themes at 390, 768 and 1440px, including long labels, errors, empty states and print previews.
