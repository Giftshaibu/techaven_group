"use client";
import Link from "next/link";
import { useState } from "react";
import { catalog, eligible, ids, price, zar, whatsapp } from "@/lib/catalog";
import {
  bases,
  options,
  features,
  special,
  toggle,
  estimate,
} from "@/lib/estimate";

import { useCurrency } from "@/hooks/use-currency";
import { Consultation } from "@/components/forms/leads";
import { QuotePreview } from "@/components/billing/quote-preview";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function Planner({
  initial,
  estimateCodes,
}: {
  initial: string;
  estimateCodes: string[];
}) {
  const [base, setBase] = useState(
    initial && eligible(+initial) ? +initial : 2,
  );
  const [extra, setExtra] = useState(0),
    [selected, select] = useState<number[]>([]),
    [review, setReview] = useState<string[]>([]);
  const [copy, setCopy] = useState(""),
    [limit, setLimit] = useState(false);
  const system = ids.includes(base);
  const [preview, setPreview] = useState(false);
  const result = estimate(base, selected, extra, review);
  const { format, date, change, code } = useCurrency(estimateCodes);
  function changeBase(i: number) {
    setBase(i);
    setExtra(0);
    select([]);
    setLimit(false);
    setCopy("");
  }
  function choice([id, label]: [number, string], radio: boolean) {
    return (
      <button
        key={id}
        className="choice"
        aria-pressed={radio ? base === id : selected.includes(id)}
        onClick={() => {
          if (radio) return changeBase(id);
          const next = toggle(selected, id);
          setLimit(next === selected);
          select(next);
          setCopy("");
        }}
      >
        <b>{label}</b>
        <span>{catalog[id][3]}</span>
        <strong>
          {radio ? "From " : "+ "}
          {zar(price(id))}
          {id === 14 ? " / month" : ""}
        </strong>
      </button>
    );
  }
  const request = (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Request a formal quote</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Request a formal quote</DialogTitle>
        <DialogDescription>
          Current estimate from {zar(result.total)} ·{" "}
          {result.plan.choices.join(", ")}
        </DialogDescription>
        <Consultation estimate={result} />
      </DialogContent>
    </Dialog>
  );
  if (preview)
    return (
      <QuotePreview
        estimate={result}
        actions={request}
        edit={() => {
          setPreview(false);
          requestAnimationFrame(() =>
            document.getElementById("preview-estimate")?.focus(),
          );
        }}
      />
    );
  return (
    <div className="wrap planner">
      <div className="intro">
        <div className="tag">Project calculator</div>
        <h1>Build your own quote</h1>
        <p>
          Choose a starting point, then tap the features you need. Your estimate
          updates instantly.
        </p>
      </div>
      <div className="planlayout">
        <div>
          <h2>What do you want to do?</h2>
          <div className="switches">
            <button
              aria-pressed={!system}
              onClick={() => system && changeBase(2)}
            >
              General projects
            </button>
            <button
              aria-pressed={system}
              onClick={() => !system && changeBase(11)}
            >
              Business Systems
            </button>
            <Link href="/systems#demos">Try demos</Link>
          </div>
          <label>
            Choose any package, platform or standalone service
            <select value={base} onChange={(e) => changeBase(+e.target.value)}>
              {catalog.map(
                ([g, t, p], i) =>
                  eligible(i) && (
                    <option key={i} value={i}>
                      {ids.includes(i) ? "Business Systems" : g} · {t} ·{" "}
                      {zar(p)}
                    </option>
                  ),
              )}
            </select>
          </label>
          <p>{catalog[base][3]}</p>
          <div className="choices">
            {(system ? options(ids) : bases).map((c) => choice(c, true))}
          </div>
          {!system && (
            <div className="quantity">
              <div>
                Extra website pages
                <br />
                <small>{zar(price(32))} each</small>
              </div>
              <button
                aria-label="Remove page"
                disabled={!extra}
                onClick={() => {
                  setExtra(extra - 1);
                  setCopy("");
                }}
              >
                −
              </button>
              {extra}
              <button
                aria-label="Add page"
                disabled={extra >= 100}
                onClick={() => {
                  setExtra(extra + 1);
                  setCopy("");
                }}
              >
                +
              </button>
            </div>
          )}
          <h2>Add features</h2>
          <p>
            Optional. Tap again to remove a feature. Choose either an existing
            booking tool or a custom calendar.
          </p>
          {features(base).map(
            ([group, items]) =>
              items.length > 0 && (
                <section key={group}>
                  <h3>{group}</h3>
                  <div className="choices">
                    {items.map((c) => choice(c, false))}
                  </div>
                </section>
              ),
          )}
          <h2>Anything more complex?</h2>
          <p>We’ll quote these requirements separately.</p>
          <div className="switches">
            {special.map((s) => (
              <button
                key={s}
                aria-pressed={review.includes(s)}
                onClick={() => {
                  setReview(
                    review.includes(s)
                      ? review.filter((t) => s !== t)
                      : [...review, s],
                  );
                  setCopy("");
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <aside id="summary">
          <div className="sumhead">
            <h2>Your estimate</h2>
            <button
              onClick={() => {
                changeBase(2);
                setReview([]);
              }}
            >
              Reset
            </button>
          </div>
          <small>Once-off project · from</small>
          <output>{zar(result.total)}</output>
          <label>
            Also show in
            <select value={code} onChange={(e) => change(e.target.value)}>
              {estimateCodes.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          {code !== "ZAR" && (
            <p>
              ≈ {format(result.total)} · {date}
            </p>
          )}
          <div className="breakdown">
            {result.lines.map(([item, p]) => (
              <div key={item}>
                <span>{item}</span>
                <b>{zar(p)}</b>
              </div>
            ))}
            {result.saving > 0 && (
              <p>Bundle saving included · {zar(result.saving)}</p>
            )}
            <div>
              Monthly care<b>{result.recurring}</b>
            </div>
          </div>
          {result.notice && <p>{result.notice}</p>}
          {limit && <p role="alert">Choose up to 24 extras per request.</p>}
          {request}
          <Button
            id="preview-estimate"
            variant="outline"
            onClick={() => setPreview(true)}
          >
            View estimate
          </Button>
          <div className="actions">
            <a href={whatsapp(result.summary)} target="_blank" rel="noopener">
              Send via WhatsApp
            </a>
            <Link
              href={
                "/consultation?service=Custom%20project&brief=" +
                encodeURIComponent(result.summary)
              }
            >
              Request a consultation
            </Link>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(result.summary);
                  setCopy("copied");
                } catch {
                  setCopy("manual");
                }
              }}
            >
              {copy === "copied" ? "Copied" : "Copy estimate"}
            </button>
          </div>
          {copy === "manual" && (
            <textarea
              aria-label="Copy estimate manually"
              readOnly
              value={result.summary}
              onFocus={(e) => e.target.select()}
            />
          )}
          <p>
            Indicative prices in rand. Hosting, subscriptions, ad spend and
            third-party fees are separate. Final scope and taxes are confirmed
            in writing.
          </p>
        </aside>
      </div>
      <a className="btn mini" href="#summary">
        From {zar(result.total)}
        {review.length ? " + review" : ""} · View estimate
      </a>
    </div>
  );
}
