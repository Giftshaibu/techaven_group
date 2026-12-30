import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["meta"];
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
          <Headline>{"Facebook & Instagram Ads"}</Headline>
          <p>Show nearby customers what your team can deliver.</p>
          <div className="actions">
            <Link className="btn" href="/quote?p=6">
              Discuss a project
            </Link>
            <a href="#rates" className="quiet">
              View pricing
            </a>
          </div>
        </div>
        <Gallery
          label="Facebook & Instagram Ads photos"
          slides={[
            [
              "Fragrance campaign production",
              'url("/images/editorial1.jpg")',
              "right bottom",
            ],
            [
              "Leather handbag campaign shoot",
              'url("/images/editorial0.jpg")',
              "left bottom",
            ],
            [
              "Boutique owner packing an order",
              'url("/images/editorial3.jpg")',
              "right bottom",
            ],
          ]}
        />
      </div>
      <section className="wrap story">
        <div>
          <div className="tag">Project approach</div>
          <h2>Test the creative direction</h2>
          <p>
            Compare a product demonstration with a lifestyle image while keeping
            the audience, offer and destination consistent.
          </p>
        </div>
        <div>
          <div className="line">
            <h3>Delivery</h3>
            <p>
              Compare two creative treatments and track how many enquiries fit
              your service area and budget.
            </p>
          </div>
          <div className="line">
            <h3>Before kickoff</h3>
            <p>
              Supply approved photos or videos and access to your business
              account.
            </p>
          </div>
          <div className="line">
            <h3>How to assess the work</h3>
            <p>
              Review cost per suitable enquiry and the proportion that request
              quotes.
            </p>
          </div>
        </div>
      </section>
      <section className="wrap rates" id="rates">
        <h2>Packages and pricing</h2>
        <CardGrid>
          <article data-cat="Ads">
            <small>Ads</small>
            <h3>Meta Ads setup</h3>
            <strong>From R3,500</strong>
            <p>
              One Facebook and Instagram campaign with audience setup and two
              ads using supplied assets.
            </p>
            <Link className="btn" href="/quote?p=6">
              Choose package
            </Link>
          </article>
          <article data-cat="Ads">
            <small>Ads</small>
            <h3>Meta launch</h3>
            <strong>From R4,900</strong>
            <p>
              Meta setup with two reviews across 30 days and a report on leads
              and spend.
            </p>
            <Link className="btn" href="/quote?p=8">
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
          <Link className="entry" href="/stores">
            <div
              className="editorial"
              role="img"
              aria-label="Skincare storefront on a laptop"
              style={{
                backgroundImage: 'url("/images/editorial0.jpg")',
                backgroundPositionX: "right",
                backgroundPositionY: "top",
              }}
            ></div>
            <div>
              <h3>E-commerce</h3>
              <p>
                Take orders online with a catalogue, secure checkout and stock
                tracking.
              </p>
            </div>
          </Link>
          <Link className="entry" href="/advertising">
            <div
              className="editorial"
              role="img"
              aria-label="Leather handbag campaign shoot"
              style={{
                backgroundImage: 'url("/images/editorial0.jpg")',
                backgroundPositionX: "left",
                backgroundPositionY: "bottom",
              }}
            ></div>
            <div>
              <h3>Digital advertising</h3>
              <p>
                Reach buyers on Google, Facebook and Instagram and track
                qualified enquiries.
              </p>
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
