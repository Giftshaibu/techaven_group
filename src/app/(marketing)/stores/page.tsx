import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["stores"];
import { Headline, Section, CardGrid } from "@/components/marketing/shared";
import { Gallery } from "@/components/layout/interactive";
import { SymbolIcon } from "@/components/icons";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <Link className="crumb" href="/solutions">
            Services
          </Link>
          <Headline>E-commerce</Headline>
          <p>
            Take orders online with a catalogue, secure checkout and stock
            tracking.
          </p>
          <div className="actions">
            <Link className="btn" href="/quote?p=4">
              Discuss a project
            </Link>
            <a href="#rates" className="quiet">
              View pricing
            </a>
          </div>
        </div>
        <Gallery
          label="E-commerce photos"
          slides={[
            [
              "Skincare storefront on a laptop",
              'url("/images/editorial0.jpg")',
              "right top",
            ],
            [
              "Boutique owner packing an order",
              'url("/images/editorial3.jpg")',
              "right bottom",
            ],
            [
              "Fragrance campaign production",
              'url("/images/editorial1.jpg")',
              "right bottom",
            ],
          ]}
        />
      </div>
      <section className="wrap story">
        <div>
          <div className="tag">Project approach</div>
          <h2>From product choice to dispatch</h2>
          <p>
            Show variations, delivery costs and stock before checkout. Give
            staff a way to reconcile payment with order status.
          </p>
        </div>
        <div>
          <div className="line">
            <h3>Delivery</h3>
            <p>
              We configure your catalogue, connect your approved payment
              provider and walk through a test order from checkout to dispatch.
            </p>
          </div>
          <div className="line">
            <h3>Before kickoff</h3>
            <p>
              Supply product photos, prices, returns policy and delivery rules.
              Allow 15–25 working days after gateway approval.
            </p>
          </div>
          <div className="line">
            <h3>How to assess the work</h3>
            <p>
              Test a purchase and check the receipt, stock change and dispatch
              email.
            </p>
          </div>
        </div>
      </section>
      <section className="wrap rates" id="rates">
        <h2>Packages and pricing</h2>
        <CardGrid>
          <article data-cat="Stores">
            <small>Stores</small>
            <h3>Online retail</h3>
            <strong>From R19,900</strong>
            <p>
              Up to ten pages, 20 simple products, one gateway, one delivery
              rule, inventory, order emails, checkout testing and training.
            </p>
            <Link className="btn" href="/quote?p=4">
              Choose package
            </Link>
          </article>
        </CardGrid>
        <p>
          Launch rates for our first five signed projects. We confirm the scope
          and applicable taxes in writing. Hosting, subscriptions and media
          spend are separate.
        </p>
        <Link className="more" href="/pricing">
          Compare all packages
        </Link>
      </section>
      <Section>
        <h2>Related services</h2>
        <div className="pair">
          <Link className="entry" href="/websites">
            <div
              className="editorial"
              role="img"
              aria-label="Architectural website design review"
              style={{
                backgroundImage: 'url("/images/editorial0.jpg")',
                backgroundPositionX: "left",
                backgroundPositionY: "top",
              }}
            ></div>
            <div>
              <h3>Website development</h3>
              <p>
                Turn mobile visits into quote requests with a fast, editable
                website.
              </p>
            </div>
          </Link>
          <Link className="entry" href="/meta">
            <div
              className="editorial"
              role="img"
              aria-label="Fragrance campaign production"
              style={{
                backgroundImage: 'url("/images/editorial1.jpg")',
                backgroundPositionX: "right",
                backgroundPositionY: "bottom",
              }}
            ></div>
            <div>
              <h3>{"Facebook & Instagram Ads"}</h3>
              <p>Show nearby customers what your team can deliver.</p>
            </div>
          </Link>
        </div>
      </Section>
      <Section>
        <h2>Project details</h2>
        <details>
          <summary>
            How do payments work?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            We ask for 50% to reserve the project, 30% at the agreed
            demonstration and 20% on acceptance.
          </p>
        </details>
        <details>
          <summary>
            Who owns the accounts?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Domains, advertising accounts and analytics stay under your control.
            We agree source code rights and third-party licences in writing.
          </p>
        </details>
        <details>
          <summary>
            What costs extra?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Hosting, domains, subscriptions, media spend and work outside the
            approved scope are separate. Your written quote confirms applicable
            taxes.
          </p>
        </details>
        <details>
          <summary>
            What happens after launch?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            We fix defects against the agreed scope for 30 days. Optional
            maintenance depends on platform and availability.
          </p>
        </details>
        <details>
          <summary>
            Can you work with my current website?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Yes. Start with an assessment so we can review the platform, access
            and changes you need.
          </p>
        </details>
      </Section>
    </>
  );
}
