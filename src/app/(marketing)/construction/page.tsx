import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["construction"];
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
          <Headline>Construction</Headline>
          <p>
            Collect the suburb, build type and budget before booking a site
            visit.
          </p>
          <div className="actions">
            <Link className="btn" href="/quote?p=16">
              Discuss a project
            </Link>
            <a href="#rates" className="quiet">
              View pricing
            </a>
          </div>
        </div>
        <Gallery
          label="Construction photos"
          slides={[
            [
              "Architect at a construction site",
              'url("/images/editorial2.jpg")',
              "left top",
            ],
            [
              "Contemporary coastal residence",
              'url("/images/editorial2.jpg")',
              "right top",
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
          <div className="tag">Industry approach</div>
          <h2>Qualify projects before site visits</h2>
          <p>
            Group completed work by scale and location. Ask about the site,
            target date and budget so the estimator can prepare.
          </p>
        </div>
        <div>
          <div className="line">
            <h3>Example engagement</h3>
            <p>
              A renovation contractor can display finished kitchens, capture a
              brief and assign the estimate to a project manager.
            </p>
          </div>
          <div className="line">
            <h3>Where to start</h3>
            <p>
              Bring an anonymised example of your current process. We’ll use it
              to scope the Automated business package and flag any custom work
              before quoting.
            </p>
          </div>
          <div className="line">
            <h3>Measures to review</h3>
            <p>
              Track suitable briefs, response times and visits that lead to
              proposals.
            </p>
          </div>
        </div>
      </section>
      <section className="wrap rates" id="rates">
        <h2>Suggested starting point</h2>
        <CardGrid>
          <article data-cat="Bundles">
            <small>Bundles</small>
            <h3>Automated business</h3>
            <strong>From R17,900</strong>
            <p>
              Business website with automated enquiry routing, a tracker and
              email alerts.
            </p>
            <Link className="btn" href="/quote?p=16">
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
        <h2>Construction FAQs</h2>
        <details>
          <summary>
            Can you screen construction enquiries before a site visit?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Yes. A brief can capture the site location, type of work and budget,
            then send qualifying projects to the estimator.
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
