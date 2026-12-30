"use client";

import { useEffect, useRef } from "react";
import { BillingDocument } from "./document";
import { Button } from "@/components/ui/button";
import { whatsapp, zar } from "@/lib/catalog";
import type { Estimate } from "@/lib/estimate";

type Props = {
  edit: () => void;
  actions?: React.ReactNode;
} & (
  | { estimate: Estimate; brief?: never }
  | {
      estimate?: never;
      brief: {
        name: string;
        email: string;
        notes: string;
        text: string;
        item?: [string, number];
        monthly: boolean;
      };
    }
);

export function QuotePreview({ estimate, brief, edit, actions }: Props) {
  const back = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    back.current?.focus({ preventScroll: true });
  }, []);
  const lines = estimate?.lines ?? (brief?.item ? [brief.item] : []);
  const monthly = brief?.monthly ?? false;
  const amount = estimate?.total ?? brief?.item?.[1];
  const total = amount === undefined ? "To be confirmed" : zar(amount);
  const totalLabel = monthly ? "Monthly care" : "Once-off estimate";
  const summary = estimate?.summary ?? brief?.text ?? "";
  return (
    <div className="wrap bills quote-preview">
      <div className="billnav">
        <Button variant="outline" ref={back} onClick={edit}>
          {estimate ? "Edit estimate" : "Edit request"}
        </Button>
      </div>
      <BillingDocument
        title={estimate ? "Project estimate" : "Quote request"}
        notice="Indicative pricing only. No payment is due."
        recipientLabel={brief ? "Requested by" : "Prepared for"}
        recipient={
          brief ? (
            <>
              <b>{brief.name}</b>
              {brief.email}
            </>
          ) : (
            <b>Your project</b>
          )
        }
        actions={
          <>
            <span className="state pending">For review</span>
            <small>{totalLabel} · ZAR</small>
            <strong>{total}</strong>
            {estimate?.plan.monthly ? (
              <p>Monthly care · {estimate.recurring}</p>
            ) : null}
            {actions}
            <Button asChild variant={estimate ? "outline" : "default"}>
              <a href={whatsapp(summary)} target="_blank" rel="noopener">
                Open WhatsApp
              </a>
            </Button>
            <p>
              Review your message in WhatsApp before sending it to +27 60 549
              0381.
            </p>
          </>
        }
      >
        <div className="dates">
          <div>
            <small>Prepared</small>
            {new Date().toLocaleDateString("en-ZA", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </div>
          <div>
            <small>Currency</small>South African rand
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Service</th>
              <th>Billing</th>
              <th>Starting price</th>
            </tr>
          </thead>
          <tbody>
            {lines.map(([name, price]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{monthly ? "Monthly" : "Once-off"}</td>
                <td>{zar(price)}</td>
              </tr>
            ))}
            {!lines.length && (
              <tr>
                <td colSpan={3}>Help me choose a package</td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="sums">
          {estimate?.saving ? (
            <div>
              Bundle saving included <b>{zar(estimate.saving)}</b>
            </div>
          ) : null}
          {estimate?.plan.monthly ? (
            <div>
              Monthly care, separate <b>{estimate.recurring}</b>
            </div>
          ) : null}
          <div className="balance">
            {totalLabel}
            <b>{total}</b>
          </div>
        </div>
        {brief && (
          <>
            <h3>Project brief</h3>
            <p className="whitespace-pre-wrap">{brief.notes}</p>
          </>
        )}
        {estimate && (
          <p>Selected services · {estimate.plan.choices.join(", ")}</p>
        )}
        {estimate?.notice && <p>{estimate.notice}</p>}
        <div className="billnote">
          Final scope, taxes and timelines will be confirmed in writing.
          Hosting, subscriptions, advertising spend and third-party fees are
          separate.
        </div>
      </BillingDocument>
    </div>
  );
}
