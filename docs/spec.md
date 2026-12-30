# TECHAVEN GROUP South Africa

## Product

Help South African teams discover website development, software, automation, AI, advertising, maintenance and advisory services. Visitors can inspect live work, try example systems, compare starting prices, prepare a brief and request a consultation or formal quote. The public site has no accounts, database or live checkout.

## Architecture

The original React 19 and React Native Web site rendered 57 JSX pages with esbuild. It injected page-specific browser scripts and produced 59 HTML files including the premium redirect and Veldray demo. Git revision `34d03a9` preserves this baseline.

The site uses Next.js App Router on Node, strict TypeScript, Tailwind CSS 4, locally owned shadcn/ui components and Radix. Use pre-rendered pages for marketing content, client components for browser features and isolated layouts for printable documents. See the [design system](design.md) for shared presentation and the [runbook](README.md) for commands.

## Customer journeys and contracts

- **Discovery** — Browse solutions, services and industries, review the two live projects and their optional sandboxed previews, open project guides or try a fictional demo. Preserve mobile navigation, desktop previews, gallery controls, touch gestures and theme selection.
- **Pricing** — Compare six standard/advanced pairs and filter 82 services, including the ten Business Systems entries. Keep catalogue array indexes stable. Each tuple contains category, service, whole rand and scope. IDs 14 (care) and 32 (extra page) are add-ons. Keep catalogue, systems and dated FX data in source control.
- **Estimator** — Read `base` or default to 2. Apply package exclusions, mutually exclusive booking choices, up to 24 extras and 0–100 extra pages. Replace eligible item combinations with cheaper bundles once. Monthly care and bespoke review items stay separate. Open View estimate to review the selected services and totals in the campaign invoice layout. Edit the estimate, share it via WhatsApp, copy it, request a consultation or submit for review.
- **Currency** — Keep quotes in ZAR. GET https://api.frankfurter.dev/v2/rates?base=ZAR and fall back to saved dated rates. Pricing supports ZAR, USD, GBP, EUR, AED, AUD, CAD and MWK. The custom MWK calculation uses USD × 3,000. The estimator offers supported standard currencies except MWK and X codes. Remember the pricing selection in `techavenCurrency`.
- **Quick quote** — Read `p`, name, email and brief. Review quote request opens the same printable layout with the visitor’s name, email, brief and starting price. Unscoped work shows “To be confirmed”. Keep the draft local until the visitor chooses WhatsApp delivery to +27 60 549 0381.
- **Consultation** — Prefill `service` and `brief`. Require name, email, project, description and consent, plus phone for phone or WhatsApp replies. Preserve company, country, industry, budget, timeline, contact and the hidden website field.
- **Formal estimate** — Require name, consent and the chosen contact detail. Include budget, service, brief and a JSON plan with items (desc, qty, price in cents), choices, review and monthly cents.
- **Delivery** — Both lead forms POST URL-encoded fields without credentials to https://techaven-billing-za.glacialounce8.chatgpt.site/api/leads. Require HTTP success and `saved`, and show the returned reference for formal estimates. Disable repeated submissions in flight. Retain input on failure and offer WhatsApp. Production requires an allowed marketing origin. Do not log personal data.
- **Billing** — Simulate quotation, deposit and payment with local state. Show three sample invoices with print support, reference copying and payment previews where applicable. Never collect payment details. Keep the standalone company profile printable.
- **Demos** — Preserve renovation, campaign, lead tracker, website audit, pipeline, inventory and booking interactions. Keep Veldray independent with its own branding and noindex.

## Acceptance

Every legacy URL reaches its clean equivalent, including existing fragments and query strings. Preserve original page metadata, legal copy, en-ZA language, email and telephone contacts. Verify both themes, keyboard access, mobile layouts, conversion failures, optional printing without automatic downloads, lead success and retry with mocks, and sample invoices. Release only after type checks, lint, tests and production build. Check the live lead origin separately before launch.

## Route inventory

| Original | Destination | Purpose |
| --- | --- | --- |
| about.html | /about | We help growing businesses attract customers and manage the work that follows. Our remote team brings website development, advertising and software into one project plan. |
| advertising.html | /advertising | Reach buyers on Google, Facebook and Instagram and track qualified enquiries. |
| advisory.html | /advisory | Plan a digital investment, review existing tools or arrange training. |
| ai.html | /ai | Answer frequent questions using your approved business information. |
| analytics.html | /analytics | Identify the numbers that matter for bookings, sales and operations. |
| audit.html | /audit | Tick each task you can complete. This checklist runs in your browser. |
| automation.html | /automation | Route new enquiries, prepare quotes and keep your team informed. |
| billing-demo.html | /billing-demo | Try the Executive package for Cape Studio. Changes stay on this page and never affect the live ledger. |
| builder.html | /builder | Choose a starting point, then tap the features you need. Your estimate updates instantly. |
| care.html | /care | Keep your site updated with backup checks and a plain-language report. |
| case.html | /case | A fictional electrician spends R3,000 and receives 30 enquiries. Several are outside the service area. See how the cost changes when only suitable jobs count. |
| commerce-pro.html | /commerce-pro | Online retail · From R49,900 · 5–7 weeks |
| construction.html | /construction | Collect the suburb, build type and budget before booking a site visit. |
| consultation.html | /consultation | Request a 30-minute consultation. Our team will contact you to confirm a time. |
| consulting.html | /consulting | Decide which systems to keep, replace or connect. |
| contact.html | /contact | Remote consultations across South Africa. Send us a brief or speak to us directly on WhatsApp. |
| demo.html | /demo | Kitchen and bathroom renovations in Cape Town. Estimate your project before arranging a site visit. |
| ecommerce.html | /ecommerce | Take customers from product discovery to a confirmed order. |
| engineering.html | /engineering | Build a customer portal, staff application or mobile product around one business process. |
| executive.html | /executive | Corporate presence · From R24,900 · 3–4 weeks |
| experiences.html | /experiences | Give customers an easy way to discover, compare and purchase your services. |
| finance.html | /finance | Help prospective clients find the right financial service and arrange a consultation. |
| google.html | /google | Reach people searching for your service in the areas you cover. |
| growth-services.html | /growth-services | Connect paid traffic to qualified enquiries and completed sales. |
| growth.html | /growth | Customer acquisition · From R39,900 · 4–6 weeks |
| index.html | / | We design websites, develop software and connect the systems your team uses to win and deliver work. |
| industries.html | /industries | Explore how a website, campaign or internal tool could support the way your business works in South Africa. |
| intelligence.html | /intelligence | Connect everyday tools and bring decisions into one report. |
| invoice-campaign.html | /invoice-campaign | Use the invoice number as your bank reference. |
| invoice-store.html | /invoice-store | Settled by EFT · 18 Dec 2026. The balance has been cleared in this example. |
| invoice-website.html | /invoice-website | Use the invoice number as your bank reference. |
| invoices.html | /invoices | Explore three fictional invoices. Review milestone charges, compare EFT and card payment previews, or save a sample as a PDF. |
| logistics.html | /logistics | Give dispatchers one view of active deliveries. |
| meta.html | /meta | Show nearby customers what your team can deliver. |
| mobile.html | /mobile | Map your core user journey and evaluate a browser-based app against native Android and iOS options. |
| pricing.html | /pricing | Compare complete projects or choose an individual service. All rates are in South African rand. We confirm scope, taxes and total cost before work starts. |
| privacy.html | /privacy | The quote builder and demonstrations run in your browser. |
| products.html | /products | Prepare a quotation, invoice a milestone and track the outstanding balance. Explore the workflow with fictional data. |
| professional.html | /professional | Turn general enquiries into structured client intake. |
| profile.html | /profile | TECHAVEN GROUP \| Company profile |
| property.html | /property | Keep property enquiries attached to the right listing and agent. |
| quote.html | /quote | Select a package to see its starting price. Review your brief before sending it on WhatsApp. This page does not send your details automatically. |
| resources.html | /resources | Check your website, compare quotes and prepare for launch. |
| software.html | /software | Give staff and customers a shared place to manage jobs, stock and requests. |
| solar.html | /solar | Separate urgent repairs from planned installations. |
| solutions.html | /solutions | Choose a discipline or combine specialist services in a premium package. |
| stores.html | /stores | Take orders online with a catalogue, secure checkout and stock tracking. |
| terms.html | /terms | The written proposal confirms your project scope and takes precedence over website estimates. |
| tourism.html | /tourism | Make direct booking enquiries easier on mobile. |
| tracker.html | /tracker | Select the next stage for each sample enquiry. Changes last until you refresh. |
| training.html | /training | Plan a practical workshop for the people using your new tools. |
| transformation.html | /transformation | Connected operations · From R89,900 · 8–12 weeks |
| websites.html | /websites | Turn mobile visits into quote requests with a fast, editable website. |
| work.html | /work | An online store for digital gift cards and subscriptions with instant delivery. |
| studies.html | /studies | Live case studies for online retail and service businesses. |
| guides.html | /guides | Project planning guides for online retail and service businesses. |
| systems.html | /systems | Try sales, inventory and booking demos and compare ten custom business systems in rand. |
| premium.html | /pricing#premium | Package comparison |
| veldray.html | /veldray | Standalone solar demonstration |

## Implementation details

| Responsibility | Source |
| --- | --- |
| Titles, descriptions and list of old URLs | `src/data/routes.json` and `next.config.ts` |
| Standard navigation, preview galleries and footer | `src/components/layout` and `src/data/navigation.ts` |
| Price catalogue, currency snapshot and system IDs | `src/data/catalog.json`, `rates.json` and `systems.json` |
| Eligibility, pricing, bundle order and conversion | `src/lib/catalog.ts`, `estimate.ts` and `currency.ts` |
| Browser-only forms, estimate and printable previews | `src/components/forms`, `builder`, `billing` and `pricing` |
| Examples and invoice actions | `src/components/demos` and the systems page |

Next.js pre-renders 54 Group pages. The builder, consultation and quick quote pages read request query parameters on the server. The company profile has an independent layout. The Veldray document is served through a rewrite. Three application routes read query parameters and none of the routes store customer details on the server.

## Behaviour examples

- Opening `/builder?base=2` starts Essential at R6,900. Adding Google Search launch replaces the two entries with Customer acquisition for R11,500. Two extra pages add R1,500, bringing the once-off total to R13,000. Care remains R599 per month. The formal plan encodes these amounts in cents.
- Bundle checks run in order 17, 16, 15, 20 and 21. Apply only a cheaper eligible bundle and remove its members before considering the next one. Switching the base clears counted extras. Reset also clears custom review requests.
- `/quote?p=14` identifies a monthly starting price. Editing the request retains form values. Printing or saving as PDF uses the browser print dialog. Neither preview takes payment or includes sample client details.
- The sample invoices cover an outstanding deposit, partly paid campaign and settled store. Only unpaid samples expose payment options. No demo submits or stores card data.
