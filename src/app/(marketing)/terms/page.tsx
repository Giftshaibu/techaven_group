import routes from "@/data/routes.json";
export const metadata = routes["terms"];
import { Headline, Section } from "@/components/marketing/shared";
import { SymbolIcon } from "@/components/icons";
export default function Page() {
  return (
    <>
      <div className="intro wrap">
        <div className="tag">Site information</div>
        <Headline>Project terms</Headline>
        <p>
          The written proposal confirms your project scope and takes precedence
          over website estimates.
        </p>
      </div>
      <Section>
        <h2>Working together</h2>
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
        <p>
          Delivery dates depend on approved content, feedback and system access.
          We agree additional fees for changes in writing. Demonstrations are
          illustrative. Campaign performance and sales are not guaranteed.
        </p>
      </Section>
    </>
  );
}
