import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["software"];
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
          <Headline>Custom software</Headline>
          <p>
            Give staff and customers a shared place to manage jobs, stock and
            requests.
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
          label="Custom software photos"
          slides={[
            [
              "Developer reviewing code",
              'url("/images/editorial1.jpg")',
              "left top",
            ],
            [
              "Colleagues planning a workflow",
              'url("/images/editorial0.jpg")',
              "right bottom",
            ],
            ["Server cabinets", 'url("/images/editorial1.jpg")', "right top"],
          ]}
        />
      </div>
      <section className="wrap story">
        <div>
          <div className="tag">Project approach</div>
          <h2>Start with one essential task</h2>
          <p>
            For dispatch, a first release might take a job from assignment to
            delivery. Define what each role can view and change.
          </p>
        </div>
        <div>
          <div className="line">
            <h3>Delivery</h3>
            <p>
              We define user roles, sketch the screens and agree on acceptance
              tests before estimating the build.
            </p>
          </div>
          <div className="line">
            <h3>Before kickoff</h3>
            <p>
              Bring one process and a sample report. Complex permissions, data
              migration and integrations are scoped separately.
            </p>
          </div>
          <div className="line">
            <h3>How to assess the work</h3>
            <p>
              Walk through a sample job and check permissions, validation and
              exports.
            </p>
          </div>
        </div>
      </section>
      <section className="wrap rates" id="rates">
        <h2>Packages and pricing</h2>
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
          <article data-cat="Software">
            <small>Software</small>
            <h3>Inventory system</h3>
            <strong>From R19,900</strong>
            <p>
              One location, stock movements, item list and low-stock report.
            </p>
            <Link className="btn" href="/quote?p=12">
              Choose package
            </Link>
          </article>
          <article data-cat="Software">
            <small>Software</small>
            <h3>Custom web app</h3>
            <strong>From R24,900</strong>
            <p>
              A scoped first release for one business workflow, with sign-in,
              dashboard and records.
            </p>
            <Link className="btn" href="/quote?p=13">
              Choose package
            </Link>
          </article>
          <article data-cat="Software">
            <small>Software</small>
            <h3>Reporting dashboard</h3>
            <strong>From R9,900</strong>
            <p>Visualise one clean data source with agreed metrics.</p>
            <Link className="btn" href="/quote?p=25">
              Choose package
            </Link>
          </article>
          <article data-cat="Software">
            <small>Software</small>
            <h3>Booking system</h3>
            <strong>From R12,900</strong>
            <p>Manage slots and confirmations for a single calendar.</p>
            <Link className="btn" href="/quote?p=26">
              Choose package
            </Link>
          </article>
          <article data-cat="Software">
            <small>Software</small>
            <h3>Customer portal</h3>
            <strong>From R19,900</strong>
            <p>Let clients sign in and track requests.</p>
            <Link className="btn" href="/quote?p=27">
              Choose package
            </Link>
          </article>
          <article data-cat="Software">
            <small>Software</small>
            <h3>Employee management</h3>
            <strong>From R19,900</strong>
            <p>Staff directory and a basic leave request workflow.</p>
            <Link className="btn" href="/quote?p=28">
              Choose package
            </Link>
          </article>
          <article data-cat="Software">
            <small>Software</small>
            <h3>Logistics system</h3>
            <strong>From R34,900</strong>
            <p>Manage dispatch, job status and delivery records.</p>
            <Link className="btn" href="/quote?p=29">
              Choose package
            </Link>
          </article>
          <article data-cat="Software">
            <small>Software</small>
            <h3>SaaS MVP</h3>
            <strong>From R39,900</strong>
            <p>Test a product idea with an agreed core feature set.</p>
            <Link className="btn" href="/quote?p=30">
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
          <Link className="entry" href="/ai">
            <div
              className="editorial"
              role="img"
              aria-label="Support specialist using a digital assistant"
              style={{
                backgroundImage: 'url("/images/editorial4.jpg")',
                backgroundPositionX: "left",
                backgroundPositionY: "top",
              }}
            ></div>
            <div>
              <h3>AI integration</h3>
              <p>
                Answer frequent questions using your approved business
                information.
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
