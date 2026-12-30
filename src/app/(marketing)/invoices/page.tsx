import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["invoices"];
import { Headline, Section, CardGrid } from "@/components/marketing/shared";
import { SymbolIcon } from "@/components/icons";
export default function Page() {
  return (
    <>
      <div className="intro wrap">
        <span className="project-status example">
          <SymbolIcon name="FlaskConical" size={16} />
          Demo
        </span>
        <Headline>Online invoices</Headline>
        <p>
          Explore three fictional invoices. Review milestone charges, compare
          EFT and card payment previews, or save a sample as a PDF.
        </p>
      </div>
      <Section>
        <h2>Choose an example</h2>
        <CardGrid>
          <article>
            <span className="project-status example">
              <SymbolIcon name="FlaskConical" size={16} />
              Demo
            </span>
            <h3>Website deposit</h3>
            <p>
              {"Cape & Coast Studio · Due"}
              <br />
              Balance due <b>R5,950.00</b>
            </p>
            <Link className="btn" href="/invoice-website">
              View invoice
            </Link>
          </article>
          <article>
            <span className="project-status example">
              <SymbolIcon name="FlaskConical" size={16} />
              Demo
            </span>
            <h3>Campaign progress</h3>
            <p>
              Oakline Interiors · Part paid
              <br />
              Balance due <b>R1,920.00</b>
            </p>
            <Link className="btn" href="/invoice-campaign">
              View invoice
            </Link>
          </article>
          <article>
            <span className="project-status example">
              <SymbolIcon name="FlaskConical" size={16} />
              Demo
            </span>
            <h3>Online store</h3>
            <p>
              Fieldstone Goods · Paid
              <br />
              Balance due <b>R0.00</b>
            </p>
            <Link className="btn" href="/invoice-store">
              View invoice
            </Link>
          </article>
        </CardGrid>
      </Section>
      <Section>
        <h2>How we bill</h2>
        <p>
          For project work, the standard milestones are 50% at booking, 30% at
          demonstration and 20% at acceptance. Each example shows how much has
          been billed, what was already paid and what is due now. The signed
          proposal sets the final terms.
        </p>
      </Section>
    </>
  );
}
