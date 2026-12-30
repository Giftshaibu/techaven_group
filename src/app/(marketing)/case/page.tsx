import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["case"];
import { Headline, Section } from "@/components/marketing/shared";
import { SymbolIcon } from "@/components/icons";
import { Campaign } from "@/components/demos/examples";
export default function Page() {
  return (
    <>
      <div className="intro wrap">
        <span className="project-status example">
          <SymbolIcon name="FlaskConical" size={16} />
          Demo
        </span>
        <Headline>Which enquiries count?</Headline>
        <p>
          A fictional electrician spends R3,000 and receives 30 enquiries.
          Several are outside the service area. See how the cost changes when
          only suitable jobs count.
        </p>
      </div>
      <Section>
        <h2>Cost per qualified enquiry</h2>
        <Campaign />
        <p>
          Review search terms and exclude locations you cannot serve before
          increasing spend.
        </p>
        <Link href="/work">All demos</Link>
      </Section>
    </>
  );
}
