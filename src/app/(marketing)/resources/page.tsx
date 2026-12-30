import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["resources"];
import { Headline, Section, CardGrid } from "@/components/marketing/shared";
import { SymbolIcon } from "@/components/icons";
export default function Page() {
  return (
    <>
      <div className="intro wrap">
        <div className="tag">Insights</div>
        <Headline>Planning a project</Headline>
        <p>Check your website, compare quotes and prepare for launch.</p>
      </div>
      <Section>
        <h2>Guides and tools</h2>
        <CardGrid>
          <article>
            <h3>Website self-assessment</h3>
            <p>Check five essentials on your own site.</p>
            <Link className="btn" href="/audit">
              Start free check
            </Link>
          </article>
          <article>
            <h3>Before buying ads</h3>
            <p>
              Test your enquiry form on a phone. Submit a sample request and
              check it arrives. Agree who follows up and how you will track
              sales.
            </p>
          </article>
          <article>
            <h3>Compare website quotes</h3>
            <p>
              Check page limits, ownership, hosting renewals, revision rounds
              and training. Ask to see the CMS before signing.
            </p>
          </article>
        </CardGrid>
      </Section>
      <Section>
        <h2>Frequently asked questions</h2>
        <details>
          <summary>
            How do payments work?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            We ask for 50% to reserve the project, 30% at the agreed
            demonstration and 20% on acceptance.
          </p>
        </details>
        <details>
          <summary>
            Who owns the accounts?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Domains, advertising accounts and analytics stay under your control.
            We agree source code rights and third-party licences in writing.
          </p>
        </details>
        <details>
          <summary>
            What costs extra?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Hosting, domains, subscriptions, media spend and work outside the
            approved scope are separate. Your written quote confirms applicable
            taxes.
          </p>
        </details>
        <details>
          <summary>
            What happens after launch?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            We fix defects against the agreed scope for 30 days. Optional
            maintenance depends on platform and availability.
          </p>
        </details>
        <details>
          <summary>
            Can you work with my current website?
            <SymbolIcon name="Plus" size={19} />
          </summary>
          <p>
            Yes. Start with an assessment so we can review the platform, access
            and changes you need.
          </p>
        </details>
      </Section>
    </>
  );
}
