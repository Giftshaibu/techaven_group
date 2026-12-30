import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["industries"];
import { Headline, Section } from "@/components/marketing/shared";
import { Gallery } from "@/components/layout/interactive";
import { SymbolIcon } from "@/components/icons";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <div className="tag">Techaven Group</div>
          <Headline>Industries we serve</Headline>
          <p>
            Explore how a website, campaign or internal tool could support the
            way your business works in South Africa.
          </p>
          <div className="actions">
            <Link className="btn" href="/quote">
              Get a free quote
            </Link>
            <Link className="quiet" href="/pricing">
              Explore pricing
            </Link>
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
      <div className="wrap directory">
        <div className="entry portfolio">
          <Link href="/construction">
            <h3>Construction</h3>
          </Link>
          <Gallery
            label="Construction photos"
            slides={[
              [
                "Architect at a construction site",
                'url("/images/editorial2.jpg")',
                "left top",
              ],
              [
                "Contemporary coastal residence",
                'url("/images/editorial2.jpg")',
                "right top",
              ],
              [
                "Colleagues planning a workflow",
                'url("/images/editorial0.jpg")',
                "right bottom",
              ],
            ]}
          />
          <Link href="/construction">
            <p>
              Collect the suburb, build type and budget before booking a site
              visit.
            </p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/property">
            <h3>Real estate</h3>
          </Link>
          <Gallery
            label="Real estate photos"
            slides={[
              [
                "Contemporary coastal residence",
                'url("/images/editorial2.jpg")',
                "right top",
              ],
              [
                "Architectural website design review",
                'url("/images/editorial0.jpg")',
                "left top",
              ],
              [
                "Consultant leading a boardroom meeting",
                'url("/images/editorial3.jpg")',
                "right top",
              ],
            ]}
          />
          <Link href="/property">
            <p>
              Keep property enquiries attached to the right listing and agent.
            </p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/solar">
            <h3>{"Solar & electrical"}</h3>
          </Link>
          <Gallery
            label="Solar & electrical photos"
            slides={[
              [
                "Commercial solar panels at sunset",
                'url("/images/editorial2.jpg")',
                "left bottom",
              ],
              [
                "Architect at a construction site",
                'url("/images/editorial2.jpg")',
                "left top",
              ],
              [
                "Campaign performance review",
                'url("/images/editorial1.jpg")',
                "left bottom",
              ],
            ]}
          />
          <Link href="/solar">
            <p>Separate urgent repairs from planned installations.</p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/logistics">
            <h3>Logistics</h3>
          </Link>
          <Gallery
            label="Logistics photos"
            slides={[
              [
                "Container terminal at sunset",
                'url("/images/editorial2.jpg")',
                "right bottom",
              ],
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
            ]}
          />
          <Link href="/logistics">
            <p>Give dispatchers one view of active deliveries.</p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/tourism">
            <h3>{"Tourism & hospitality"}</h3>
          </Link>
          <Gallery
            label="Tourism & hospitality photos"
            slides={[
              [
                "Private safari lodge suite",
                'url("/images/editorial3.jpg")',
                "left top",
              ],
              [
                "Skincare storefront on a laptop",
                'url("/images/editorial0.jpg")',
                "right top",
              ],
              [
                "Contemporary coastal residence",
                'url("/images/editorial2.jpg")',
                "right top",
              ],
            ]}
          />
          <Link href="/tourism">
            <p>Make direct booking enquiries easier on mobile.</p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/professional">
            <h3>Professional services</h3>
          </Link>
          <Gallery
            label="Professional services photos"
            slides={[
              [
                "Consultant leading a boardroom meeting",
                'url("/images/editorial3.jpg")',
                "right top",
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
          <Link href="/professional">
            <p>Turn general enquiries into structured client intake.</p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/finance">
            <h3>Finance</h3>
          </Link>
          <Gallery
            label="Finance photos"
            slides={[
              [
                "Financial adviser reviewing reports",
                'url("/images/editorial3.jpg")',
                "left bottom",
              ],
              [
                "Consultant leading a boardroom meeting",
                'url("/images/editorial3.jpg")',
                "right top",
              ],
              [
                "Developer reviewing code",
                'url("/images/editorial1.jpg")',
                "left top",
              ],
            ]}
          />
          <Link href="/finance">
            <p>
              Help prospective clients find the right financial service and
              arrange a consultation.
            </p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/ecommerce">
            <h3>E-commerce</h3>
          </Link>
          <Gallery
            label="E-commerce photos"
            slides={[
              [
                "Boutique owner packing an order",
                'url("/images/editorial3.jpg")',
                "right bottom",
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
          <Link href="/ecommerce">
            <p>Take customers from product discovery to a confirmed order.</p>
          </Link>
        </div>
      </div>
      <Section>
        <h2>Industry FAQs</h2>
        <details>
          <summary>
            Can you screen construction enquiries before a site visit?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Yes. A brief can capture the site location, type of work and budget,
            then send qualifying projects to the estimator.
          </p>
        </details>
        <details>
          <summary>
            Can enquiries go directly to the listing agent?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Yes. We can pass the property reference and viewing preferences to
            the assigned agent. Existing listing feeds need an integration
            review.
          </p>
        </details>
        <details>
          <summary>
            Can urgent electrical jobs be separated from solar quotes?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Yes. Separate intake paths let you prioritise repairs and request
            site details for planned installations.
          </p>
        </details>
        <details>
          <summary>
            Can customers check delivery progress?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            A portal can display selected milestones against a job reference.
            Live tracking depends on access to your dispatch or fleet system.
          </p>
        </details>
        <details>
          <summary>
            Can guests book directly through our website?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            We can connect an approved booking engine or capture date requests.
            Live room availability requires a compatible reservation system.
          </p>
        </details>
        <details>
          <summary>
            Can you route new clients by practice area?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Yes. We can match the selected service to an adviser and request an
            appointment without collecting confidential files.
          </p>
        </details>
        <details>
          <summary>
            How do you handle sensitive financial documents?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Public forms should collect only callback details. We scope document
            exchange separately through your approved secure channel.
          </p>
        </details>
        <details>
          <summary>
            Can our shop sync inventory and online orders?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            We review your stock system and catalogue first. Compatible systems
            can share availability, orders and fulfilment updates.
          </p>
        </details>
      </Section>
    </>
  );
}
