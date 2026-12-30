# Agent handoff · TECHAVEN GROUP South Africa

## Start here

Work in `techavenGroup.za`. Read the [project spec and route inventory](spec.md), [design rules](design.md) and [run commands](README.md). Check `git status --short` before touching files. The baseline is `34d03a9` on main. The working tree already had a package-lock name change to `techavenGroup.za`, preserved during migration.

## Next task

Prepare a staging deployment of the Node application once a host and origin are confirmed. No deployment has been made. Check that the hosting configuration runs `npm run build` followed by `npm start` and serves the Next.js application at the domain root. Remove any host setting that publishes the old dist directory. The site's external lead API allows specific browser origins. Verify the intended marketing origin with the billing service owner before attempting an authorised end-to-end submission.

1. Run the checks in the README from a clean checkout. Confirm both legacy and clean URLs on the preview, including `/builder.html?base=2`, `/quote.html?p=14` and `/premium.html`. Test the mobile navigation and desktop flyouts in both themes.
2. On a permitted origin with test data, verify a consultation and a formal estimate arrive exactly once in the separate billing system. Check the reference, consent and monthly cents. Do not bypass origin checks or put credentials in the frontend.
3. Confirm the live Frankfurter response date and fallback labels. Review the custom MWK assumption with the owner before changing it. Check external client previews, WhatsApp handoff and PDF/print layout on real mobile devices. Embedded client sites can restrict framing.
4. Record the release commit, host, verification evidence and any unresolved failures here. If the release fails, restore the previous deployment and its matching hosting configuration. The original static snapshot can be inspected with `git show 34d03a9:README.md`.

## Migration map

| Area | Where to continue | Status |
| --- | --- | --- |
| Routes and metadata | App Router pages, src/data/routes.json and next.config.ts | 57 pages ported. Home uses the root path. Legacy redirects and the Veldray rewrite are explicit. |
| Brand and navigation | src/app styles, src/components/layout, src/components/ui and src/data/navigation.ts | Local fonts, Solar icons, theme persistence, responsive menus, previews and footer |
| Scope and pricing | src/lib/catalog.ts, estimate.ts, currency.ts and src/data | Preserve all 82 positions, ten system IDs, dated rates and cents in outgoing plans |
| Customer enquiries | src/components/forms, builder and pricing | Two lead workflows, local-only quick quote, WhatsApp, clipboard and optional browser printing |
| Examples | src/components/demos, systems page and public/demos | Local simulations. Veldray keeps its own self-contained HTML, scripts, styles and noindex. |
| Print | Profile in the documents group, invoice pages, src/components/billing and tools.css | The standalone profile omits the site shell. Invoices hide payment actions when printing. |
| Tests | tests/unit and tests/browser | Vitest business rules and Playwright production checks with intercepted network calls |

## Maintenance notes

- The reference frontend is a separate Malawi marketplace. Its visual system applies here. Its checkout, CMS and backend do not belong in this project.
- Change shared design variables first. Keep generated shadcn primitives local. Use `node scripts/icons.mjs` after updating the Solar mapping. Avoid remote dependencies for icons or typefaces.
- Keep route keys stable and add new routes to the spec and metadata catalogue. The redirect list derives from catalogue keys. Keep the data used to render initial select options identical on server and client. Node and Chrome can advertise different currency lists.
- Marketing offers also appear as written copy on service, profile and premium pages. Review those references together with catalogue price changes. Never reorder the catalogue without a plan to migrate existing numeric links.
- After each substantial change, update this file with completed work, commands run, results, outstanding risks and the next concrete task.

## Verification on 30 December 2026

Tested locally on Windows, Node 24.19.0 and npm 12.2.1. The production build passed with Next.js 16.5.3. No live leads or deployments were made.

| Check | Result |
| --- | --- |
| TypeScript and ESLint | Both passed with no diagnostics |
| Vitest | 4 passed covering catalogue IDs, bundle discounts, recurring charges, exclusions and fallback exchange rates |
| Playwright with installed Chrome | 10 passed covering all 57 routes, redirects, metadata, links, anchors, 390px overflow, menus, industry layout, theme persistence, print controls, sample payments, demos, filtering, quote previews, mock delivery, retry and prefill |
| Visual review | Compared original and migrated layouts using local browser captures. Checked desktop and mobile views, including dark mode. A formal accessibility audit and physical device testing remain open. |

Lead submissions and FX failures were tested with interception. The billing service and live exchange feed still need verification on the deployment origin. npm reported that ESLint 9 is deprecated. Review the compatible ESLint upgrade with the next dependency maintenance pass.

### Desktop navigation follow-up

Fixed the collapsing link column in both dropdowns and corrected three labels imported with JSX syntax. The production build and two targeted Playwright checks passed. The new test in `tests/browser/navigation.spec.ts` checks each link and its matching preview at 1181px and 1920px. Both menus were also inspected in Edge on the local invoice page. Staging verification remains the next task.

### Quote and header follow-up

The header now starts with Home, Products and Industries. Business Systems and Solutions live in Products. The homepage industry links have two columns and no arrows. The builder and quick quote render editable previews using the campaign invoice layout, with optional browser printing. Drafts live in component state and clear on reload. Keep sample payment controls out of these previews. The production build, type check, lint, four unit tests and ten browser tests passed. The background server was stopped to leave port 3000 for the user’s terminal.
