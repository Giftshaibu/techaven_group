import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["executive"];
import { Headline, Section, CardGrid } from "@/components/marketing/shared";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <div className="tag">Premium solutions</div>
          <Headline>Executive</Headline>
          <p>Corporate presence · From R24,900 · 3–4 weeks</p>
          <div className="actions">
            <Link className="btn" href="/consultation?service=Executive">
              Request a proposal
            </Link>
            <Link className="quiet" href="/pricing#premium">
              Compare packages
            </Link>
          </div>
        </div>
        <div
          className="editorial"
          role="img"
          aria-label="Corporate presence"
          style={{
            backgroundImage: 'url("/images/editorial2.jpg")',
            backgroundPositionX: "right",
            backgroundPositionY: "top",
          }}
        ></div>
      </div>
      <Section>
        <h2>Included in this project</h2>
        <p>
          Up to 15 pages, custom layouts, brand refinement, company profile,
          analytics, technical SEO and 60 days of defect support.
        </p>
        <p>
          Timing starts after content, account access and scope approval.
          Hosting, licences, gateway fees and advertising spend are separate.
        </p>
      </Section>
      <Section>
        <h2>Payment milestones</h2>
        <CardGrid>
          <article>
            <h3>Deposit</h3>
            <p>40% · R9,960</p>
          </article>
          <article>
            <h3>Design approval</h3>
            <p>20% · R4,980</p>
          </article>
          <article>
            <h3>Working demonstration</h3>
            <p>30% · R7,470</p>
          </article>
          <article>
            <h3>Final delivery</h3>
            <p>10% · R2,490</p>
          </article>
        </CardGrid>
      </Section>
      <Section>
        <h2>How we deliver</h2>
        <CardGrid>
          <article>
            <h3>Discovery and scope</h3>
            <p>
              We map the customer journey, agree on measures of success and
              confirm the cost of each milestone.
            </p>
          </article>
          <article>
            <h3>Design and development</h3>
            <p>
              Review the layout before we build. Test the working version with
              your own team and request agreed revisions.
            </p>
          </article>
          <article>
            <h3>Launch and handover</h3>
            <p>
              Approve the final checks, take control of your accounts and
              receive training and post-launch support.
            </p>
          </article>
        </CardGrid>
      </Section>
    </>
  );
}
