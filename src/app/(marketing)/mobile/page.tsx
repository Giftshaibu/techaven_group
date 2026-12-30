import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["mobile"];
import { Headline, Section } from "@/components/marketing/shared";
import { Gallery } from "@/components/layout/interactive";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <div className="tag">By consultation</div>
          <Headline>Mobile app development</Headline>
          <p>
            Map your core user journey and evaluate a browser-based app against
            native Android and iOS options.
          </p>
          <div className="actions">
            <Link
              className="btn"
              href="/consultation?service=Mobile%20app%20development"
            >
              Book a consultation
            </Link>
          </div>
        </div>
        <Gallery
          label="Mobile app development photos"
          slides={[
            [
              "Mobile app development",
              'url("/images/editorial1.jpg")',
              "left top",
            ],
            [
              "Fragrance campaign production",
              'url("/images/editorial1.jpg")',
              "right bottom",
            ],
            [
              "Developer reviewing code",
              'url("/images/editorial1.jpg")',
              "left top",
            ],
          ]}
        />
      </div>
      <Section>
        <h2>Planning the engagement</h2>
        <p>
          A discovery session covers devices, offline needs, authentication,
          integrations and release ownership. We confirm feasibility and
          delivery capacity before quoting development.
        </p>
        <p>
          Availability, fees and delivery dates are confirmed after discovery.
        </p>
      </Section>
    </>
  );
}
