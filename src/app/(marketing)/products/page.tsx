import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["products"];
import { Headline, Section, CardGrid } from "@/components/marketing/shared";
import { SymbolIcon } from "@/components/icons";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <div className="tag">Built at Techaven</div>
          <span className="project-status example">
            <SymbolIcon name="FlaskConical" size={16} />
            Demo
          </span>
          <Headline>TECHAVEN Billing</Headline>
          <p>
            Prepare a quotation, invoice a milestone and track the outstanding
            balance. Explore the workflow with fictional data.
          </p>
          <div className="actions">
            <Link className="btn" href="/billing-demo">
              Try the demo
            </Link>
            <Link className="quiet" href="/invoices">
              Sample invoices
            </Link>
          </div>
        </div>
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
      </div>
      <Section>
        <h2>Our internal billing application</h2>
        <CardGrid>
          <article>
            <h3>Quotations</h3>
            <p>
              Select services and agree on scope before converting a proposal to
              an invoice.
            </p>
          </article>
          <article>
            <h3>Client invoices</h3>
            <p>
              Share an individual invoice link by WhatsApp or email. Online
              checkout requires an active merchant account.
            </p>
          </article>
          <article>
            <h3>Payment history</h3>
            <p>
              Record partial payments, check overdue balances and review
              receipts.
            </p>
          </article>
        </CardGrid>
      </Section>
      <Section>
        <h2>Product roadmap</h2>
        <p>
          We are exploring standalone tools for sales pipelines, online retail,
          analytics, workflow automation and project planning. These are
          concepts with no announced release dates.
        </p>
        <Link
          className="btn"
          href="/consultation?service=Product%20demonstration"
        >
          Request a demo
        </Link>
      </Section>
    </>
  );
}
