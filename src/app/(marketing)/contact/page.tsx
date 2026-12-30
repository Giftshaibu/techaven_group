import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["contact"];
import { Headline, Section, ContactLines } from "@/components/marketing/shared";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <div className="tag">Contact</div>
          <Headline>Talk to our team</Headline>
          <p>
            Remote consultations across South Africa. Send us a brief or contact
            us by email or WhatsApp.
          </p>
          <div className="actions">
            <Link className="btn" href="/consultation?service=">
              Book a consultation
            </Link>
            <ContactLines />
          </div>
        </div>
        <div
          className="editorial"
          role="img"
          aria-label="Cape Town skyline at dusk"
          style={{
            backgroundImage: 'url("/images/editorial4.jpg")',
            backgroundPositionX: "left",
            backgroundPositionY: "bottom",
          }}
        ></div>
      </div>
      <Section>
        <h2>Already know your scope?</h2>
        <Link className="btn" href="/quote">
          Prepare a WhatsApp quote request
        </Link>
      </Section>
    </>
  );
}
