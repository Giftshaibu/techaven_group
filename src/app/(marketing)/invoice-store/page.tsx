import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["invoice-store"];
import { Headline, ContactLines } from "@/components/marketing/shared";
import { PrintButton } from "@/components/demos/invoice";
export default function Page() {
  return (
    <>
      <div className="wrap bills">
        <div className="billnav">
          <Link href="/invoices">All invoice samples</Link>
          <div className="switcher">
            <Link href="/invoice-website">Website deposit</Link>
            <Link href="/invoice-campaign">Campaign progress</Link>
            <Link className="chosen" href="/invoice-store">
              Online store
            </Link>
          </div>
        </div>
        <div className="billgrid">
          <article className="paper">
            <div className="billhead">
              <img width="154" src="/logos/techaven.png" alt="TECHAVEN" />
              <div>
                <Headline>Invoice</Headline>TH-DEMO-003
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
                <b>Fieldstone Goods</b>Durban, South Africa
              </div>
            </div>
            <div className="dates">
              <div>
                <small>Issued</small>14 Dec 2026
              </div>
              <div>
                <small>Due date</small>21 Dec 2026
              </div>
              <div>
                <small>Milestone</small>Final acceptance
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
                    <b>Online retail</b>
                    <small>Stores · 100% billed</small>
                  </td>
                  <td>R19,900.00</td>
                  <td>R19,900.00</td>
                </tr>
              </tbody>
            </table>
            <div className="sums">
              <div>
                Billed to date <b>R19,900.00</b>
              </div>
              <div>
                Payments received <b>R19,900.00</b>
              </div>
              <div className="balance">
                Balance due <b>R0.00</b>
              </div>
            </div>
            <div className="billnote">
              Settled by EFT · 18 Dec 2026
              <br />
              Payment complete. No further payment required.
              <br />
              All amounts in ZAR. No VAT calculation in this example.
            </div>
          </article>
          <aside className="payments">
            <span className="state ">Paid</span>
            <small>Amount due · ZAR</small>
            <strong>R0.00</strong>
            <h3>Payment complete</h3>
            <p>
              Settled by EFT · 18 Dec 2026. The balance has been cleared in this
              example.
            </p>
            <hr />
            <PrintButton />
            <p>Sample only. No live payments.</p>
          </aside>
        </div>
      </div>
    </>
  );
}
