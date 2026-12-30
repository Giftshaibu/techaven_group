import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["engineering"];
import { Headline } from "@/components/marketing/shared";
import { Gallery } from "@/components/layout/interactive";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <div className="tag">Solutions</div>
          <Headline>Software engineering</Headline>
          <p>
            Build a customer portal, staff application or mobile product around
            one business process.
          </p>
          <div className="actions">
            <Link
              className="btn"
              href="/consultation?service=Software%20engineering"
            >
              Book a consultation
            </Link>
          </div>
        </div>
        <Gallery
          label="Software engineering photos"
          slides={[
            [
              "Developer reviewing code",
              'url("/images/editorial1.jpg")',
              "left top",
            ],
            ["Server cabinets", 'url("/images/editorial1.jpg")', "right top"],
            [
              "Colleagues planning a workflow",
              'url("/images/editorial0.jpg")',
              "right bottom",
            ],
          ]}
        />
      </div>
      <div className="wrap directory">
        <div className="entry portfolio">
          <Link href="/software">
            <h3>Custom software</h3>
          </Link>
          <Gallery
            label="Custom software photos"
            slides={[
              [
                "Developer reviewing code",
                'url("/images/editorial1.jpg")',
                "left top",
              ],
              [
                "Colleagues planning a workflow",
                'url("/images/editorial0.jpg")',
                "right bottom",
              ],
              ["Server cabinets", 'url("/images/editorial1.jpg")', "right top"],
            ]}
          />
          <Link href="/software">
            <p>
              Give staff and customers a shared place to manage jobs, stock and
              requests.
            </p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/mobile">
            <h3>Mobile app development</h3>
          </Link>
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
          <Link href="/mobile">
            <p>
              Map your core user journey and evaluate a browser-based app
              against native Android and iOS options.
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
      </div>
    </>
  );
}
