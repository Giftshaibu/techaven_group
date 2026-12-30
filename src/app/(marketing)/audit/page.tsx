import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["audit"];
import { Headline, Section } from "@/components/marketing/shared";
import { Audit } from "@/components/demos/examples";
export default function Page() {
  return (
    <>
      <div className="intro wrap">
        <div className="tag">Free self-assessment</div>
        <Headline>Check your website</Headline>
        <p>
          Tick each task you can complete. This checklist runs in your browser.
        </p>
      </div>
      <Section>
        <h2>Mobile website check</h2>
        <Audit />
        <Link className="btn" href="/quote?p=2">
          Plan improvements
        </Link>
      </Section>
    </>
  );
}
