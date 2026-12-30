import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["property"];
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
          <Headline>Real estate</Headline>
          <p>
            Keep property enquiries attached to the right listing and agent.
          </p>
          <div className="actions">
            <Link className="btn" href="/quote?p=11">
              Discuss a project
            </Link>
            <a href="#rates" className="quiet">
              View pricing
            </a>
          </div>
        </div>
        <Gallery
          label="Real estate photos"
          slides={[
            [
              "Contemporary coastal residence",
              'url("/images/editorial2.jpg")',
              "right top",
            ],
            [
              "Architectural website design review",
              'url("/images/editorial0.jpg")',
              "left top",
            ],
            [
              "Consultant leading a boardroom meeting",
              'url("/images/editorial3.jpg")',
              "right top",
            ],
          ]}
        />
      </div>
      <section className="wrap story">
        <div>
          <div className="tag">Industry approach</div>
          <h2>Viewings with context</h2>
          <p>
            Give each listing its own page and carry its reference into the
            viewing request. Offer a choice of appointment times.
          </p>
        </div>
        <div>
          <div className="line">
            <h3>Example engagement</h3>
            <p>
              A buyer chooses a viewing slot and the agent receives a request
              with the property reference.
            </p>
          </div>
          <div className="line">
            <h3>Where to start</h3>
            <p>
              Bring an anonymised example of your current process. We’ll use it
              to scope the Customer management package and flag any custom work
              before quoting.
            </p>
          </div>
          <div className="line">
            <h3>Measures to review</h3>
            <p>
              Review requests by property, confirmed viewings and agent response
              times.
            </p>
          </div>
        </div>
      </section>
      <section className="wrap rates" id="rates">
        <h2>Suggested starting point</h2>
        <CardGrid>
          <article data-cat="Software">
            <small>Software</small>
            <h3>Customer management</h3>
            <strong>From R14,900</strong>
            <p>
              A simple contact database with lead stages, notes and export. One
              team and one permission level.
            </p>
            <Link className="btn" href="/quote?p=11">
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
          <Link className="entry" href="/software">
            <div
              className="editorial"
              role="img"
              aria-label="Developer reviewing code"
              style={{
                backgroundImage: 'url("/images/editorial1.jpg")',
                backgroundPositionX: "left",
                backgroundPositionY: "top",
              }}
            ></div>
            <div>
              <h3>Custom software</h3>
              <p>
                Give staff and customers a shared place to manage jobs, stock
                and requests.
              </p>
            </div>
          </Link>
        </div>
      </Section>
      <Section>
        <h2>Real estate FAQs</h2>
        <details>
          <summary>
            Can enquiries go directly to the listing agent?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Yes. We can pass the property reference and viewing preferences to
            the assigned agent. Existing listing feeds need an integration
            review.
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
