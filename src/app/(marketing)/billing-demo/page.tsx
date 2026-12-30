import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["billing-demo"];
import { Headline, Section } from "@/components/marketing/shared";
import { SymbolIcon } from "@/components/icons";
import { Trial } from "@/components/demos/examples";
export default function Page() {
  return (
    <>
      <div className="intro wrap">
        <span className="project-status example">
          <SymbolIcon name="FlaskConical" size={16} />
          Demo
        </span>
        <Headline>From quote to payment</Headline>
        <p>
          Try the Executive package for Cape Studio. Changes stay on this page
          and never affect the live ledger.
        </p>
      </div>
      <Section>
        <h2>Executive · R24,900</h2>
        <Trial />
      </Section>
      <Section>
        <h2>Explore billing</h2>
        <Link className="btn" href="/invoices">
          View sample invoices
        </Link>
      </Section>
    </>
  );
}
