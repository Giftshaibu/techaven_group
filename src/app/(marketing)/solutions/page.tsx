import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["solutions"];
import { Headline, Section, CardGrid } from "@/components/marketing/shared";
import { Gallery } from "@/components/layout/interactive";
import { SymbolIcon } from "@/components/icons";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <div className="tag">Capabilities</div>
          <Headline>Our solutions</Headline>
          <p>
            Choose a discipline or combine specialist services in a premium
            package.
          </p>
          <div className="actions">
            <Link className="btn" href="/pricing#premium">
              Premium solutions
            </Link>
            <Link className="quiet" href="/systems">
              Business Systems
            </Link>
          </div>
        </div>
        <div
          className="editorial"
          role="img"
          aria-label="Creative studio"
          style={{
            backgroundImage: 'url("/images/editorial4.jpg")',
            backgroundPositionX: "right",
            backgroundPositionY: "top",
          }}
        ></div>
      </div>
      <div className="wrap directory">
        <div className="entry portfolio">
          <Link href="/engineering">
            <h3>Software engineering</h3>
          </Link>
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
          <Link href="/engineering">
            <p>
              Build a customer portal, staff application or mobile product
              around one business process.
            </p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/experiences">
            <h3>Digital experiences</h3>
          </Link>
          <Gallery
            label="Digital experiences photos"
            slides={[
              [
                "Architectural website design review",
                'url("/images/editorial0.jpg")',
                "left top",
              ],
              [
                "Skincare storefront on a laptop",
                'url("/images/editorial0.jpg")',
                "right top",
              ],
              [
                "Fragrance campaign production",
                'url("/images/editorial1.jpg")',
                "right bottom",
              ],
            ]}
          />
          <Link href="/experiences">
            <p>
              Give customers an easy way to discover, compare and purchase your
              services.
            </p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/intelligence">
            <h3>{"AI & business intelligence"}</h3>
          </Link>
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
          <Link href="/intelligence">
            <p>Connect everyday tools and bring decisions into one report.</p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/growth-services">
            <h3>Digital growth</h3>
          </Link>
          <Gallery
            label="Digital growth photos"
            slides={[
              [
                "Leather handbag campaign shoot",
                'url("/images/editorial0.jpg")',
                "left bottom",
              ],
              [
                "Fragrance campaign production",
                'url("/images/editorial1.jpg")',
                "right bottom",
              ],
              [
                "Campaign performance review",
                'url("/images/editorial1.jpg")',
                "left bottom",
              ],
            ]}
          />
          <Link href="/growth-services">
            <p>
              Connect paid traffic to qualified enquiries and completed sales.
            </p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/advisory">
            <h3>Technology advisory</h3>
          </Link>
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
          <Link href="/advisory">
            <p>
              Plan a digital investment, review existing tools or arrange
              training.
            </p>
          </Link>
        </div>
      </div>
      <Section>
        <h2>Individual services</h2>
        <CardGrid>
          <Link className="tile" href="/websites">
            <SymbolIcon name="CodeXml" size={30} />
            <h3>Website development</h3>
            <p>
              Turn mobile visits into quote requests with a fast, editable
              website.
            </p>
          </Link>
          <Link className="tile" href="/stores">
            <SymbolIcon name="PanelsTopLeft" size={30} />
            <h3>E-commerce</h3>
            <p>
              Take orders online with a catalogue, secure checkout and stock
              tracking.
            </p>
          </Link>
          <Link className="tile" href="/advertising">
            <SymbolIcon name="Workflow" size={30} />
            <h3>Digital advertising</h3>
            <p>
              Reach buyers on Google, Facebook and Instagram and track qualified
              enquiries.
            </p>
          </Link>
          <Link className="tile" href="/automation">
            <SymbolIcon name="ChartNoAxesCombined" size={30} />
            <h3>Business automation</h3>
            <p>
              Route new enquiries, prepare quotes and keep your team informed.
            </p>
          </Link>
          <Link className="tile" href="/software">
            <SymbolIcon name="BriefcaseBusiness" size={30} />
            <h3>Custom software</h3>
            <p>
              Give staff and customers a shared place to manage jobs, stock and
              requests.
            </p>
          </Link>
          <Link className="tile" href="/care">
            <SymbolIcon name="ShieldCheck" size={30} />
            <h3>Website maintenance</h3>
            <p>
              Keep your site updated with backup checks and a plain-language
              report.
            </p>
          </Link>
          <Link className="tile" href="/google">
            <SymbolIcon name="CodeXml" size={30} />
            <h3>Google Ads</h3>
            <p>
              Reach people searching for your service in the areas you cover.
            </p>
          </Link>
          <Link className="tile" href="/meta">
            <SymbolIcon name="PanelsTopLeft" size={30} />
            <h3>{"Facebook & Instagram Ads"}</h3>
            <p>Show nearby customers what your team can deliver.</p>
          </Link>
          <Link className="tile" href="/ai">
            <SymbolIcon name="Workflow" size={30} />
            <h3>AI integration</h3>
            <p>
              Answer frequent questions using your approved business
              information.
            </p>
          </Link>
          <Link className="tile" href="/mobile">
            <SymbolIcon name="ChartNoAxesCombined" size={30} />
            <h3>Mobile app development</h3>
            <p>
              Map your core user journey and evaluate a browser-based app
              against native Android and iOS options.
            </p>
          </Link>
          <Link className="tile" href="/analytics">
            <SymbolIcon name="BriefcaseBusiness" size={30} />
            <h3>Business intelligence</h3>
            <p>
              Identify the numbers that matter for bookings, sales and
              operations.
            </p>
          </Link>
          <Link className="tile" href="/consulting">
            <SymbolIcon name="ShieldCheck" size={30} />
            <h3>Technology consulting</h3>
            <p>Decide which systems to keep, replace or connect.</p>
          </Link>
          <Link className="tile" href="/training">
            <SymbolIcon name="CodeXml" size={30} />
            <h3>Team training</h3>
            <p>
              Plan a practical workshop for the people using your new tools.
            </p>
          </Link>
        </CardGrid>
      </Section>
    </>
  );
}
