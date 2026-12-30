import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["intelligence"];
import { Headline } from "@/components/marketing/shared";
import { Gallery } from "@/components/layout/interactive";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <div className="tag">Solutions</div>
          <Headline>{"AI & business intelligence"}</Headline>
          <p>Connect everyday tools and bring decisions into one report.</p>
          <div className="actions">
            <Link
              className="btn"
              href="/consultation?service=AI%20%26%20business%20intelligence"
            >
              Book a consultation
            </Link>
          </div>
        </div>
        <Gallery
          label="AI & business intelligence photos"
          slides={[
            [
              "Support specialist using a digital assistant",
              'url("/images/editorial4.jpg")',
              "left top",
            ],
            [
              "Campaign performance review",
              'url("/images/editorial1.jpg")',
              "left bottom",
            ],
            [
              "Support specialist using a digital assistant",
              'url("/images/editorial4.jpg")',
              "left top",
            ],
          ]}
        />
      </div>
      <div className="wrap directory">
        <div className="entry portfolio">
          <Link href="/ai">
            <h3>AI integration</h3>
          </Link>
          <Gallery
            label="AI integration photos"
            slides={[
              [
                "Support specialist using a digital assistant",
                'url("/images/editorial4.jpg")',
                "left top",
              ],
              [
                "Colleagues planning a workflow",
                'url("/images/editorial0.jpg")',
                "right bottom",
              ],
              [
                "Developer reviewing code",
                'url("/images/editorial1.jpg")',
                "left top",
              ],
            ]}
          />
          <Link href="/ai">
            <p>
              Answer frequent questions using your approved business
              information.
            </p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/automation">
            <h3>Business automation</h3>
          </Link>
          <Gallery
            label="Business automation photos"
            slides={[
              [
                "Colleagues planning a workflow",
                'url("/images/editorial0.jpg")',
                "right bottom",
              ],
              [
                "Developer reviewing code",
                'url("/images/editorial1.jpg")',
                "left top",
              ],
              [
                "Support specialist using a digital assistant",
                'url("/images/editorial4.jpg")',
                "left top",
              ],
            ]}
          />
          <Link href="/automation">
            <p>
              Route new enquiries, prepare quotes and keep your team informed.
            </p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/analytics">
            <h3>Business intelligence</h3>
          </Link>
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
          <Link href="/analytics">
            <p>
              Identify the numbers that matter for bookings, sales and
              operations.
            </p>
          </Link>
        </div>
      </div>
    </>
  );
}
