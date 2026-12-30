import routes from "@/data/routes.json";
export const metadata = routes["privacy"];
import { Headline, Section } from "@/components/marketing/shared";
export default function Page() {
  return (
    <>
      <div className="intro wrap">
        <div className="tag">Site information</div>
        <Headline>Privacy notice</Headline>
        <p>The quote builder and demonstrations run in your browser.</p>
      </div>
      <Section>
        <h2>Your information</h2>
        <p>
          Previewing an estimate or a quick quote keeps the details in your
          browser. The WhatsApp button opens your brief in WhatsApp for review
          before sending, subject to its own privacy practices. Avoid including
          passwords or sensitive client information.
        </p>
        <p>
          This site does not install advertising trackers. Hosting providers may
          process technical request data to serve and protect the site.
        </p>
      </Section>
      <Section>
        <h2>Consultation requests</h2>
        <p>
          When you submit a consultation or custom quote request, TECHAVEN
          stores the entered details and enquiry stage in its billing system for
          follow-up. A daily network identifier helps limit spam. Contact +27 60
          549 0381 to request access, correction or deletion. Please keep
          sensitive information out of your brief.
        </p>
      </Section>
    </>
  );
}
