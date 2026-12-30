import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["invoice-campaign"];
import { BillingDocument } from "@/components/billing/document";
import { Payment } from "@/components/demos/invoice";
export default function Page() {
  return (
    <>
      <div className="wrap bills">
        <div className="billnav">
          <Link href="/invoices">All invoice samples</Link>
          <div className="switcher">
            <Link href="/invoice-website">Website deposit</Link>
            <Link className="chosen" href="/invoice-campaign">
              Campaign progress
            </Link>
            <Link href="/invoice-store">Online store</Link>
          </div>
        </div>
        <BillingDocument
          title="Invoice"
          reference="TH-DEMO-002"
          notice="Sample only · Fictional client · Not a tax invoice"
          recipientLabel="Bill to"
          recipient={
            <>
              <b>Oakline Interiors</b>Johannesburg, South Africa
            </>
          }
          actions={
            <>
              <span className="state pending">Part paid</span>
              <small>Amount due · ZAR</small>
              <strong>R1,920.00</strong>
              <Payment amount="R1,920.00" reference="TH-DEMO-002" />
              <p>Sample only. No live payments.</p>
            </>
          }
        >
          <div className="dates">
            <div>
              <small>Issued</small>21 Dec 2026
            </div>
            <div>
              <small>Due date</small>28 Dec 2026
            </div>
            <div>
              <small>Milestone</small>Working demonstration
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
                  <b>Landing page</b>
                  <small>Websites · 80% billed</small>
                </td>
                <td>R2,900.00</td>
                <td>R2,320.00</td>
              </tr>
              <tr>
                <td>
                  <b>Google Ads setup</b>
                  <small>Ads · 80% billed</small>
                </td>
                <td>R3,500.00</td>
                <td>R2,800.00</td>
              </tr>
            </tbody>
          </table>
          <div className="sums">
            <div>
              Billed to date <b>R5,120.00</b>
            </div>
            <div>
              Payments received <b>R3,200.00</b>
            </div>
            <div className="balance">
              Balance due <b>R1,920.00</b>
            </div>
          </div>
          <div className="billnote">
            Deposit received · 14 Dec 2026
            <br />
            Payment options · EFT or card via hosted checkout. Reference
            TH-DEMO-002.
            <br />
            R1,280.00 remains for future milestones and is excluded from this
            invoice.
            <br />
            All amounts in ZAR. No VAT calculation in this example.
          </div>
        </BillingDocument>
      </div>
    </>
  );
}
