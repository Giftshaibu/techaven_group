import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["analytics"];
import { Headline, Section } from "@/components/marketing/shared";
import { Gallery } from "@/components/layout/interactive";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <div className="tag">By consultation</div>
          <Headline>Business intelligence</Headline>
          <p>
            Identify the numbers that matter for bookings, sales and operations.
          </p>
          <div className="actions">
            <Link
              className="btn"
              href="/consultation?service=Business%20intelligence"
            >
              Book a consultation
            </Link>
          </div>
        </div>
        <Gallery
          label="Business intelligence photos"
          slides={[
            [
              "Business intelligence",
              'url("/images/editorial1.jpg")',
              "left bottom",
            ],
            [
              "Financial adviser reviewing reports",
              'url("/images/editorial3.jpg")',
              "left bottom",
            ],
            [
              "Colleagues planning a workflow",
              'url("/images/editorial0.jpg")',
              "right bottom",
            ],
          ]}
        />
      </div>
      <Section>
        <h2>Planning the engagement</h2>
        <p>
          Bring one anonymised report. We define each metric, check data quality
          and agree who can see the dashboard.
        </p>
        <p>
          Availability, fees and delivery dates are confirmed after discovery.
        </p>
      </Section>
    </>
  );
}
