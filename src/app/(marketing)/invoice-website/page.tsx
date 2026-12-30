import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["invoice-website"];
import { Headline, ContactLines } from "@/components/marketing/shared";
import { Payment, PrintButton } from "@/components/demos/invoice";
export default function Page() {
  return (
    <>
      <div className="wrap bills">
        <div className="billnav">
          <Link href="/invoices">All invoice samples</Link>
          <div className="switcher">
            <Link className="chosen" href="/invoice-website">
              Website deposit
            </Link>
            <Link href="/invoice-campaign">Campaign progress</Link>
            <Link href="/invoice-store">Online store</Link>
          </div>
        </div>
        <div className="billgrid">
          <article className="paper">
            <div className="billhead">
              <img width="154" src="/logos/techaven.png" alt="TECHAVEN" />
              <div>
                <Headline>Invoice</Headline>TH-DEMO-001
              </div>
            </div>
            <div className="samplebar">
              Sample only · Fictional client · Not a tax invoice
            </div>
            <div className="parties">
              <div>
                <small>From</small>
                <b>TECHAVEN GROUP</b>South Africa
                <ContactLines />
              </div>
              <div>
                <small>Bill to</small>
                <b>{"Cape & Coast Studio"}</b>Cape Town, South Africa
              </div>
            </div>
            <div className="dates">
              <div>
                <small>Issued</small>27 Dec 2026
              </div>
              <div>
                <small>Due date</small>03 Jan 2027
              </div>
              <div>
                <small>Milestone</small>Project booking
              </div>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Agreed price</th>
                  <th>Billed to date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>Business</b>
                    <small>Websites · 50% billed</small>
                  </td>
                  <td>R11,900.00</td>
                  <td>R5,950.00</td>
                </tr>
              </tbody>
            </table>
            <div className="sums">
              <div>
                Billed to date <b>R5,950.00</b>
              </div>
              <div>
                Payments received <b>R0.00</b>
              </div>
              <div className="balance">
                Balance due <b>R5,950.00</b>
              </div>
            </div>
            <div className="billnote">
              Payment options · EFT or card via hosted checkout. Reference
              TH-DEMO-001.
              <br />
              R5,950.00 remains for future milestones and is excluded from this
              invoice.
              <br />
              All amounts in ZAR. No VAT calculation in this example.
            </div>
          </article>
          <aside className="payments">
            <span className="state pending">Due</span>
            <small>Amount due · ZAR</small>
            <strong>R5,950.00</strong>
            <Payment amount="R5,950.00" reference="TH-DEMO-001" />
            <hr />
            <PrintButton />
            <p>Sample only. No live payments.</p>
          </aside>
        </div>
      </div>
    </>
  );
}
