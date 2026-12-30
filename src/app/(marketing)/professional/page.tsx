import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["professional"];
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
          <Headline>Professional services</Headline>
          <p>Turn general enquiries into structured client intake.</p>
          <div className="actions">
            <Link className="btn" href="/quote?p=3">
              Discuss a project
            </Link>
            <a href="#rates" className="quiet">
              View pricing
            </a>
          </div>
        </div>
        <Gallery
          label="Professional services photos"
          slides={[
            [
              "Consultant leading a boardroom meeting",
              'url("/images/editorial3.jpg")',
              "right top",
            ],
            [
              "Financial adviser reviewing reports",
              'url("/images/editorial3.jpg")',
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
          <div className="tag">Industry approach</div>
          <h2>Make the first meeting productive</h2>
          <p>
            Connect practice areas to specialist expertise. Ask for the purpose
            of the meeting so the right adviser can prepare.
          </p>
        </div>
        <div>
          <div className="line">
            <h3>Example engagement</h3>
            <p>
              Let clients select a service and arrange a consultation before
              sharing confidential documents.
            </p>
          </div>
          <div className="line">
            <h3>Where to start</h3>
            <p>
              Bring an anonymised example of your current process. We’ll use it
              to scope the Business package and flag any custom work before
              quoting.
            </p>
          </div>
          <div className="line">
            <h3>Measures to review</h3>
            <p>
              Compare consultation attendance, assignment times and suitability
              of enquiries.
            </p>
          </div>
        </div>
      </section>
      <section className="wrap rates" id="rates">
        <h2>Suggested starting point</h2>
        <CardGrid>
          <article data-cat="Websites">
            <small>Websites</small>
            <h3>Business</h3>
            <strong>From R11,900</strong>
            <p>
              Up to ten pages, Essential features, keyword planning, blog,
              structured data, training and three revision rounds.
            </p>
            <Link className="btn" href="/quote?p=3">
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
        <h2>Professional services FAQs</h2>
        <details>
          <summary>
            Can you route new clients by practice area?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Yes. We can match the selected service to an adviser and request an
            appointment without collecting confidential files.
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
