import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["automation"];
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
          <Headline>Business automation</Headline>
          <p>
            Route new enquiries, prepare quotes and keep your team informed.
          </p>
          <div className="actions">
            <Link className="btn" href="/quote?p=9">
              Discuss a project
            </Link>
            <a href="#rates" className="quiet">
              View pricing
            </a>
          </div>
        </div>
        <Gallery
          label="Business automation photos"
          slides={[
            [
              "Colleagues planning a workflow",
              'url("/images/editorial0.jpg")',
              "right bottom",
            ],
            [
              "Developer reviewing code",
              'url("/images/editorial1.jpg")',
              "left top",
            ],
            [
              "Support specialist using a digital assistant",
              'url("/images/editorial4.jpg")',
              "left top",
            ],
          ]}
        />
      </div>
      <section className="wrap story">
        <div>
          <div className="tag">Project approach</div>
          <h2>One owner for every request</h2>
          <p>
            Map required fields, approval steps and responsibility for
            exceptions. Keep manual review for unusual cases.
          </p>
        </div>
        <div>
          <div className="line">
            <h3>Delivery</h3>
            <p>
              We trace one repetitive task, connect your existing tools and test
              duplicate entries and failed notifications.
            </p>
          </div>
          <div className="line">
            <h3>Before kickoff</h3>
            <p>
              Show us a sample with personal details removed. We confirm
              connector fees, access and exceptions before the build.
            </p>
          </div>
          <div className="line">
            <h3>How to assess the work</h3>
            <p>Test a duplicate, a missing field and a failed connection.</p>
          </div>
        </div>
      </section>
      <section className="wrap rates" id="rates">
        <h2>Packages and pricing</h2>
        <CardGrid>
          <article data-cat="Automation">
            <small>Automation</small>
            <h3>Enquiry automation</h3>
            <strong>From R6,900</strong>
            <p>
              Connect a form to a shared tracker and email. Includes duplicate
              checks, alerts and training.
            </p>
            <Link className="btn" href="/quote?p=9">
              Choose package
            </Link>
          </article>
          <article data-cat="Automation">
            <small>Automation</small>
            <h3>Quotation system</h3>
            <strong>From R8,900</strong>
            <p>Generate a quote from an approved rate table.</p>
            <Link className="btn" href="/quote?p=23">
              Choose package
            </Link>
          </article>
          <article data-cat="Automation">
            <small>Automation</small>
            <h3>WhatsApp integration</h3>
            <strong>From R7,500</strong>
            <p>Route a customer request into one existing workflow.</p>
            <Link className="btn" href="/quote?p=24">
              Choose package
            </Link>
          </article>
          <article data-cat="Automation">
            <small>Automation</small>
            <h3>AI support assistant</h3>
            <strong>From R9,900</strong>
            <p>
              A website assistant using approved FAQs, a human fallback and test
              questions. Usage billed separately.
            </p>
            <Link className="btn" href="/quote?p=10">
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
