"use client";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
export function PrintButton() {
  return <Button onClick={() => window.print()}>Print or save PDF</Button>;
}
export function Payment({
  amount,
  reference,
}: {
  amount: string;
  reference: string;
}) {
  const [card, setCard] = useState(false),
    [copy, setCopy] = useState("Copy reference");
  const ref = useRef<HTMLElement>(null);
  return (
    <>
      <h3>Payment method</h3>
      <div className="switches">
        <button aria-pressed={!card} onClick={() => setCard(false)}>
          Bank EFT
        </button>
        <button aria-pressed={card} onClick={() => setCard(true)}>
          Card
        </button>
      </div>
      {!card ? (
        <>
          <p>Use the invoice number as your bank reference.</p>
          <small>Payment reference</small>
          <b ref={ref}>{reference}</b>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(reference);
                setCopy("Reference copied");
              } catch {
                if (ref.current)
                  window.getSelection()?.selectAllChildren(ref.current);
                setCopy("Selected for copying");
              }
            }}
          >
            {copy}
          </button>
          <p>Bank details are withheld in this sample.</p>
        </>
      ) : (
        <>
          <p>
            A live invoice would open a secure checkout hosted by the payment
            provider.
          </p>
          <Dialog>
            <DialogTrigger asChild>
              <Button>Preview checkout</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>Checkout preview</DialogTitle>
              <h2>{amount}</h2>
              <p>TECHAVEN GROUP · {reference}</p>
              <DialogDescription>
                Demo only. No card details are requested and no payment will be
                taken.
              </DialogDescription>
              <DialogClose asChild>
                <Button>Close preview</Button>
              </DialogClose>
            </DialogContent>
          </Dialog>
        </>
      )}
      <hr />
    </>
  );
}
