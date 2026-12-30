import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["consulting"];
import { Headline, Section } from "@/components/marketing/shared";
import { Gallery } from "@/components/layout/interactive";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <div className="tag">By consultation</div>
          <Headline>Technology consulting</Headline>
          <p>Decide which systems to keep, replace or connect.</p>
          <div className="actions">
            <Link
              className="btn"
              href="/consultation?service=Technology%20consulting"
            >
              Book a consultation
            </Link>
          </div>
        </div>
        <Gallery
          label="Technology consulting photos"
          slides={[
            [
              "Technology consulting",
              'url("/images/editorial3.jpg")',
              "right top",
            ],
            [
              "Colleagues planning a workflow",
              'url("/images/editorial0.jpg")',
              "right bottom",
            ],
            ["Creative studio", 'url("/images/editorial4.jpg")', "right top"],
          ]}
        />
      </div>
      <Section>
        <h2>Planning the engagement</h2>
        <p>
          We review current costs, workflow bottlenecks and dependencies. The
          proposed engagement includes a prioritised roadmap and budget ranges.
        </p>
        <p>
          Availability, fees and delivery dates are confirmed after discovery.
        </p>
      </Section>
    </>
  );
}
