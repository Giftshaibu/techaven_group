import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["training"];
import { Headline, Section } from "@/components/marketing/shared";
import { Gallery } from "@/components/layout/interactive";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <div className="tag">By consultation</div>
          <Headline>Team training</Headline>
          <p>Plan a practical workshop for the people using your new tools.</p>
          <div className="actions">
            <Link className="btn" href="/consultation?service=Team%20training">
              Book a consultation
            </Link>
          </div>
        </div>
        <Gallery
          label="Team training photos"
          slides={[
            ["Team training", 'url("/images/editorial4.jpg")', "right top"],
            [
              "Consultant leading a boardroom meeting",
              'url("/images/editorial3.jpg")',
              "right top",
            ],
            [
              "Support specialist using a digital assistant",
              'url("/images/editorial4.jpg")',
              "left top",
            ],
          ]}
        />
      </div>
      <Section>
        <h2>Planning the engagement</h2>
        <p>
          Choose one workflow, audience and skill level. We agree on a hands-on
          exercise, reference guide and follow-up session.
        </p>
        <p>
          Availability, fees and delivery dates are confirmed after discovery.
        </p>
      </Section>
    </>
  );
}
