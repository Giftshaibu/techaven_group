import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["advertising"];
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
          <Headline>Digital advertising</Headline>
          <p>
            Reach buyers on Google, Facebook and Instagram and track qualified
            enquiries.
          </p>
          <div className="actions">
            <Link className="btn" href="/quote?p=5">
              Discuss a project
            </Link>
            <a href="#rates" className="quiet">
              View pricing
            </a>
          </div>
        </div>
        <Gallery
          label="Digital advertising photos"
          slides={[
            [
              "Leather handbag campaign shoot",
              'url("/images/editorial0.jpg")',
              "left bottom",
            ],
            [
              "Fragrance campaign production",
              'url("/images/editorial1.jpg")',
              "right bottom",
            ],
            [
              "Campaign performance review",
              'url("/images/editorial1.jpg")',
              "left bottom",
            ],
          ]}
        />
      </div>
      <section className="wrap story">
        <div>
          <div className="tag">Project approach</div>
          <h2>Choose where to spend</h2>
          <p>
            Use Search to reach people comparing providers and social ads to
            introduce a new collection. Start with one offer per audience.
          </p>
        </div>
        <div>
          <div className="line">
            <h3>Delivery</h3>
            <p>
              Choose Search to capture existing demand or Meta to introduce a
              visual offer. We agree on a qualified lead before launch.
            </p>
          </div>
          <div className="line">
            <h3>Before kickoff</h3>
            <p>
              You own the account and pay the platform directly. Media spend and
              ongoing management are separate.
            </p>
          </div>
          <div className="line">
            <h3>How to assess the work</h3>
            <p>Compare qualified enquiries and cost per booked conversation.</p>
          </div>
        </div>
      </section>
      <section className="wrap rates" id="rates">
        <h2>Packages and pricing</h2>
        <CardGrid>
          <article data-cat="Ads">
            <small>Ads</small>
            <h3>Google Ads setup</h3>
            <strong>From R3,500</strong>
            <p>
              One Search campaign, one region, keywords, exclusions, ad copy and
              one conversion event.
            </p>
            <Link className="btn" href="/quote?p=5">
              Choose package
            </Link>
          </article>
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
            <h3>Google Search launch</h3>
            <strong>From R4,900</strong>
            <p>
              Search setup plus two optimisation reviews over 30 days and a
              performance report.
            </p>
            <Link className="btn" href="/quote?p=7">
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
          <article data-cat="Ads">
            <small>Ads</small>
            <h3>Campaign and landing page</h3>
            <strong>From R7,500</strong>
            <p>
              One focused page with a single-platform campaign launch and
              conversion tracking.
            </p>
            <Link className="btn" href="/quote?p=20">
              Choose package
            </Link>
          </article>
          <article data-cat="Ads">
            <small>Ads</small>
            <h3>Google and Meta launch</h3>
            <strong>From R8,900</strong>
            <p>Two campaigns with shared reporting and 30 days of reviews.</p>
            <Link className="btn" href="/quote?p=21">
              Choose package
            </Link>
          </article>
          <article data-cat="Ads">
            <small>Ads</small>
            <h3>Lead generation funnel</h3>
            <strong>From R12,900</strong>
            <p>
              Landing page, one campaign, lead capture, email follow-up and
              outcome reporting.
            </p>
            <Link className="btn" href="/quote?p=22">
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
          <Link className="entry" href="/google">
            <div
              className="editorial"
              role="img"
              aria-label="Campaign performance review"
              style={{
                backgroundImage: 'url("/images/editorial1.jpg")',
                backgroundPositionX: "left",
                backgroundPositionY: "bottom",
              }}
            ></div>
            <div>
              <h3>Google Ads</h3>
              <p>
                Reach people searching for your service in the areas you cover.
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
