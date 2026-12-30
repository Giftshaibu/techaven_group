import routes from "@/data/routes.json";
export const metadata = routes["profile"];
import { Headline, ContactLines } from "@/components/marketing/shared";
import { ThemeButton } from "@/components/layout/interactive";
export default function Page() {
  return (
    <main className="profile wrap" id="main">
      <ThemeButton />
      <header>
        <img width="160" src="/logos/techaven.png" alt="Techaven Group" />
        <small>Company profile</small>
      </header>
      <Headline>
        Make it easy to ask for a quote.
        <br />
        Make it easy to follow up.
      </Headline>
      <p>
        TECHAVEN GROUP builds websites, runs search advertising and connects
        business software for South African service companies. We work remotely,
        agree on a price before development and hand over the accounts and
        documentation your team needs.
      </p>
      <aside>
        <b>For a contractor, here’s what that means.</b> A homeowner finds your
        service on Google, checks your past work and sends their suburb and job
        details from a phone. Your office gets a notification. The request goes
        into a shared tracker with a person responsible for the next step.
      </aside>
      <h2>Launch offers</h2>
      <p>
        Introductory rates for the first five signed client projects across all
        packages. All prices are in rand. We confirm applicable taxes and the
        full amount in writing before you commit.
      </p>
      <table>
        <tbody>
          <tr>
            <th>Project</th>
            <th>Scope</th>
            <th>Fee</th>
          </tr>
          <tr>
            <td>Business website</td>
            <td>
              5 mobile-friendly pages, editable content, quote form, WhatsApp
              link, search basics, analytics, 2 revision rounds and handover.
            </td>
            <td>R6,900</td>
          </tr>
          <tr>
            <td>Growth website</td>
            <td>
              Up to 10 pages, business website features, service keyword plan,
              blog, relevant structured data, 3 revision rounds in total and
              staff training.
            </td>
            <td>R11,900</td>
          </tr>
          <tr>
            <td>Online shop</td>
            <td>
              Up to 20 simple products, one payment gateway, one delivery rule,
              stock tracking, order emails, test checkout and training.
            </td>
            <td>R19,900</td>
          </tr>
          <tr>
            <td>Google Search launch</td>
            <td>
              One service and region, up to 3 ad groups, ad copy, exclusions,
              one conversion action, 2 optimisation reviews in 30 days and a
              report.
            </td>
            <td>R4,900</td>
          </tr>
          <tr>
            <td>Enquiry automation</td>
            <td>
              One form connected to a shared tracker and email. Includes
              duplicate checks, failure alerts, testing and a walkthrough.
            </td>
            <td>R6,900</td>
          </tr>
          <tr>
            <td>Custom software</td>
            <td>
              We map one business process and define roles, screens and
              acceptance tests. Build price agreed after scoping.
            </td>
            <td>By quote</td>
          </tr>
        </tbody>
      </table>
      <h2>How we work</h2>
      <p>
        We agree on scope, content and dates, then demonstrate the work before
        launch. Payment is 50% to book, 30% at the agreed demonstration and 20%
        on acceptance. We fix defects against the agreed scope for 30 days after
        handover.
      </p>
      <p>
        You supply approved text, images and account access. Ad spend goes
        directly to Google. Hosting, domains, paid tools, ongoing management and
        additional features are separate. You retain control of your accounts.
      </p>
      <aside>
        <b>Request a fixed quote</b>   Send us your service area, current
        website and the task you want customers or staff to complete. We’ll
        reply with the proposed scope, price and delivery milestones.
        <br />
        <ContactLines />
      </aside>
    </main>
  );
}
