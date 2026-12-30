import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["demo"];
import { Headline, Section } from "@/components/marketing/shared";
import { SymbolIcon } from "@/components/icons";
import { Estimator } from "@/components/demos/examples";
export default function Page() {
  return (
    <>
      <div className="intro wrap">
        <span className="project-status example">
          <SymbolIcon name="FlaskConical" size={16} />
          Demo
        </span>
        <Headline>Cape Build Renovations</Headline>
        <p>
          Kitchen and bathroom renovations in Cape Town. Estimate your project
          before arranging a site visit.
        </p>
      </div>
      <Section>
        <h2>Estimate a renovation</h2>
        <Estimator />
        <p>Illustrative rates only. Actual work requires a site visit.</p>
        <Link href="/work">All demos</Link>
      </Section>
    </>
  );
}
