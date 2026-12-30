import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["solar"];
import { Headline, Section, CardGrid } from "@/components/marketing/shared";
import { Gallery } from "@/components/layout/interactive";
import { SymbolIcon } from "@/components/icons";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <Link className="crumb" href="/industries">
            Industries
          </Link>
          <Headline>{"Solar & electrical"}</Headline>
          <p>Separate urgent repairs from planned installations.</p>
          <div className="actions">
            <Link className="btn" href="/quote?p=15">
              Discuss a project
            </Link>
            <a href="#rates" className="quiet">
              View pricing
            </a>
          </div>
        </div>
        <Gallery
          label="Solar & electrical photos"
          slides={[
            [
              "Commercial solar panels at sunset",
              'url("/images/editorial2.jpg")',
              "left bottom",
            ],
            [
              "Architect at a construction site",
              'url("/images/editorial2.jpg")',
              "left top",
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
          <div className="tag">Industry approach</div>
          <h2>Separate installations from call-outs</h2>
          <p>
            Use different questions for repairs and new installations. Capture
            the building type and suburb before assigning a team.
          </p>
        </div>
        <div>
          <div className="line">
            <h3>Example engagement</h3>
            <p>
              Route enquiries by service area and job type so installers can
              prepare before calling.
            </p>
          </div>
          <div className="line">
            <h3>Where to start</h3>
            <p>
              Bring an anonymised example of your current process. We’ll use it
              to scope the Customer acquisition package and flag any custom work
              before quoting.
            </p>
          </div>
          <div className="line">
            <h3>Measures to review</h3>
            <p>
              Measure bookings by service area and the share of enquiries you
              can fulfil.
            </p>
          </div>
        </div>
      </section>
      <section className="wrap rates" id="rates">
        <h2>Suggested starting point</h2>
        <CardGrid>
          <article data-cat="Bundles">
            <small>Bundles</small>
            <h3>Customer acquisition</h3>
            <strong>From R11,500</strong>
            <p>
              Essential website plus a Google Search launch with 30 days of
              optimisation.
            </p>
            <Link className="btn" href="/quote?p=15">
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
          <Link className="entry" href="/automation">
            <div
              className="editorial"
              role="img"
              aria-label="Colleagues planning a workflow"
              style={{
                backgroundImage: 'url("/images/editorial0.jpg")',
                backgroundPositionX: "right",
                backgroundPositionY: "bottom",
              }}
            ></div>
            <div>
              <h3>Business automation</h3>
              <p>
                Route new enquiries, prepare quotes and keep your team informed.
              </p>
            </div>
          </Link>
        </div>
      </Section>
      <Section>
        <h2>{"Solar & electrical FAQs"}</h2>
        <details>
          <summary>
            Can urgent electrical jobs be separated from solar quotes?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Yes. Separate intake paths let you prioritise repairs and request
            site details for planned installations.
          </p>
        </details>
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
