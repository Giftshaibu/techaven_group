"use client";
import { useState } from "react";
import Link from "next/link";
import { useCurrency } from "@/hooks/use-currency";
import { catalog, ids, zar, eligible, price } from "@/lib/catalog";
import { pricingCodes } from "@/lib/currency";
import { Input } from "@/components/ui/input";
import { SymbolIcon } from "@/components/icons";
const names = new Intl.DisplayNames(["en"], { type: "currency" });
export function Prices() {
  const [group, setGroup] = useState("All"),
    [pack, setPack] = useState("2"),
    [amount, setAmount] = useState(String(price(2)));
  const { format, code, change, rate, date, saved, loading } =
    useCurrency(pricingCodes);
  const renderPrice = (id: number) => (
    <Link href={eligible(id) ? "/builder?base=" + id : "/quote?p=" + id}>
      From <strong>{zar(price(id))}</strong>
      {id === 14 ? " / month" : ""}
      {code !== "ZAR" && (
        <small className="fxlabel">≈ {format(price(id))}</small>
      )}
    </Link>
  );
  return (
    <>
      <section className="wrap fx" id="currency">
        <div>
          <h2>
            <SymbolIcon name="Calculator" /> Currency calculator
          </h2>
          <label>
            Package
            <select
              value={pack}
              onChange={(e) => {
                setPack(e.target.value);
                if (e.target.value) setAmount(String(price(+e.target.value)));
              }}
            >
              <option value="">Custom amount</option>
              {catalog.map(([g, t, p], i) => (
                <option key={i} value={i}>
                  {g} · {t} · {zar(p)}
                </option>
              ))}
            </select>
          </label>
          <div className="inputs">
            <label>
              Amount in ZAR
              <Input
                type="number"
                min="0"
                max="999999999"
                step="0.01"
                value={amount}
                onChange={(e) => {
                  setPack("");
                  setAmount(e.target.value);
                }}
              />
            </label>
            <label>
              Convert to
              <select value={code} onChange={(e) => change(e.target.value)}>
                {pricingCodes.map((c) => (
                  <option key={c} value={c}>
                    {c} · {names.of(c)}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        <div className="fxout">
          <small>Estimated cost</small>
          <output>
            {amount !== "" &&
            +amount >= 0 &&
            +amount <= 999999999 &&
            Number.isInteger(Math.round(+amount * 1e6) / 1e4)
              ? format(+amount)
              : "Enter a valid amount"}
          </output>
          {code === "ZAR"
            ? "Prices are already in South African rand."
            : (code === "MWK" ? "Custom rate · 1 USD = 3,000 MWK · " : "") +
              "1 ZAR = " +
              Number(rate.toFixed(6)) +
              " " +
              code +
              " · " +
              date +
              (saved ? (loading ? " · Checking rates…" : " · Saved rate") : "")}
          <p>
            Indicative only. Bank rates and fees may differ. Quotes remain in
            rand.
          </p>
          <a href="https://frankfurter.dev/" target="_blank" rel="noopener">
            Frankfurter rates
          </a>
        </div>
      </section>
      <div className="wrap studio">
        <nav className="switches">
          <a href="#premium">Compare packages</a>
          <Link href="/systems">Business Systems</Link>
          <a href="#services">All services</a>
          <Link href="/builder">Build a quote</Link>
        </nav>
        <section id="premium">
          <small>01 / Complete projects</small>
          <h2>How much do you need at launch?</h2>
          <p>
            Choose a starting scope. Advanced includes the standard project.
            Select either price to tailor your estimate.
          </p>
          {[3, 39, 40, 41, 42, 75].map((id, j) => (
            <article key={id} className="pair">
              <h3>{catalog[id][1]}</h3>
              {[id, 76 + j].map((i, k) => (
                <div key={i}>
                  <small>{k ? "Advanced" : "Standard"}</small>
                  <p>{catalog[i][3]}</p>
                  {renderPrice(i)}
                </div>
              ))}
            </article>
          ))}
        </section>
        <section id="services">
          <small>02 / À la carte</small>
          <h2>Choose individual services</h2>
          <div className="switches">
            {[
              "All",
              "Business Systems",
              ...new Set(catalog.map((x) => x[0])),
            ].map((x) => (
              <button
                key={x}
                onClick={() => setGroup(x)}
                aria-pressed={group === x}
              >
                {x}
              </button>
            ))}
          </div>
          {catalog.map(
            ([g, n, , d], i) =>
              (group === "All" ||
                group === g ||
                (group === "Business Systems" && ids.includes(i))) && (
                <article key={i} className="pair">
                  <div>
                    <small>{g}</small>
                    <h3>{n}</h3>
                  </div>
                  <p>{d}</p>
                  {renderPrice(i)}
                </article>
              ),
          )}
        </section>
        <Link className="btn" href="/invoices">
          Explore sample invoices
        </Link>
      </div>
    </>
  );
}
