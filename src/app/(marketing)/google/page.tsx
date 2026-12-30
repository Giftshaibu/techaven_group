import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["google"];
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
          <Headline>Google Ads</Headline>
          <p>Reach people searching for your service in the areas you cover.</p>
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
          label="Google Ads photos"
          slides={[
            [
              "Campaign performance review",
              'url("/images/editorial1.jpg")',
              "left bottom",
            ],
            [
              "Leather handbag campaign shoot",
              'url("/images/editorial0.jpg")',
              "left bottom",
            ],
            [
              "Colleagues planning a workflow",
              'url("/images/editorial0.jpg")',
              "right bottom",
            ],
          ]}
        />
      </div>
      <section className="wrap story">
        <div>
          <div className="tag">Project approach</div>
          <h2>Match the search to the offer</h2>
          <p>
            Group searches by location and urgency. Send each visitor to a
            relevant service page and exclude unrelated searches.
          </p>
        </div>
        <div>
          <div className="line">
            <h3>Delivery</h3>
            <p>
              We group searches by intent, exclude irrelevant terms and check
              that a test conversion is recorded.
            </p>
          </div>
          <div className="line">
            <h3>Before kickoff</h3>
            <p>
              Provide your service areas, margin per job and monthly ad budget.
            </p>
          </div>
          <div className="line">
            <h3>How to assess the work</h3>
            <p>
              Compare terms behind booked work with those that spend budget
              without producing suitable leads.
            </p>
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
            <h3>Campaign audit</h3>
            <strong>From R1,500</strong>
            <p>
              Review one ad account and receive prioritised recommendations.
            </p>
            <Link className="btn" href="/quote?p=19">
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
