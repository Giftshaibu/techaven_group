import { ContactLines } from "@/components/marketing/shared";
import { PrintButton } from "@/components/demos/invoice";

type BillingDocumentProps = {
  title: string;
  reference?: string;
  notice: string;
  recipientLabel: string;
  recipient: React.ReactNode;
  children: React.ReactNode;
  actions: React.ReactNode;
};

export function BillingDocument({
  title,
  reference,
  notice,
  recipientLabel,
  recipient,
  children,
  actions,
}: BillingDocumentProps) {
  return (
    <div className="billgrid">
      <article className="paper">
        <div className="billhead">
          <img width="154" src="/logos/techaven.png" alt="TECHAVEN" />
          <div>
            <h1>{title}</h1>
            {reference}
          </div>
        </div>
        <div className="samplebar">{notice}</div>
        <div className="parties">
          <div>
            <small>From</small>
            <b>TECHAVEN GROUP</b>South Africa
            <ContactLines />
          </div>
          <div>
            <small>{recipientLabel}</small>
            {recipient}
          </div>
        </div>
        {children}
      </article>
      <aside className="payments">
        {actions}
        <PrintButton />
      </aside>
    </div>
  );
}
