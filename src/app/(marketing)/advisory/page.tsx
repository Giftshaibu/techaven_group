import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["advisory"];
import { Headline } from "@/components/marketing/shared";
import { Gallery } from "@/components/layout/interactive";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <div className="tag">Solutions</div>
          <Headline>Technology advisory</Headline>
          <p>
            Plan a digital investment, review existing tools or arrange
            training.
          </p>
          <div className="actions">
            <Link
              className="btn"
              href="/consultation?service=Technology%20advisory"
            >
              Book a consultation
            </Link>
          </div>
        </div>
        <Gallery
          label="Technology advisory photos"
          slides={[
            [
              "Technology consulting",
              'url("/images/editorial3.jpg")',
              "right top",
            ],
            ["Creative studio", 'url("/images/editorial4.jpg")', "right top"],
            [
              "Financial adviser reviewing reports",
              'url("/images/editorial3.jpg")',
              "left bottom",
            ],
          ]}
        />
      </div>
      <div className="wrap directory">
        <div className="entry portfolio">
          <Link href="/consulting">
            <h3>Technology consulting</h3>
          </Link>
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
          <Link href="/consulting">
            <p>Decide which systems to keep, replace or connect.</p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/training">
            <h3>Team training</h3>
          </Link>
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
          <Link href="/training">
            <p>
              Plan a practical workshop for the people using your new tools.
            </p>
          </Link>
        </div>
      </div>
    </>
  );
}
