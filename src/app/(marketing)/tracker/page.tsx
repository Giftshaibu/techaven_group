import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["tracker"];
import { Headline, Section } from "@/components/marketing/shared";
import { SymbolIcon } from "@/components/icons";
import { Tracker } from "@/components/demos/examples";
export default function Page() {
  return (
    <>
      <div className="intro wrap">
        <span className="project-status example">
          <SymbolIcon name="FlaskConical" size={16} />
          Demo
        </span>
        <Headline>Field Desk</Headline>
        <p>
          Select the next stage for each sample enquiry. Changes last until you
          refresh.
        </p>
      </div>
      <Section>
        <h2>Open enquiries</h2>
        <Tracker />
        <Link href="/work">All demos</Link>
      </Section>
    </>
  );
}
