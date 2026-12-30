"use client";
import Link from "next/link";
import { useState } from "react";
import { Headline } from "@/components/marketing/shared";
import { ArrowUpRight, Users, Boxes, CalendarDays } from "@/components/icons";
import { catalog, ids } from "@/lib/catalog";
const money = (n: number) => "R" + n.toLocaleString("en-US");
const demos = [
  [11, Users, "Sales pipeline"],
  [12, Boxes, "Stock control"],
  [26, CalendarDays, "Bookings"],
] as const;
function Lab() {
  const [tab, setTab] = useState(0),
    [stages, setStages] = useState([0, 1, 2]),
    [stock, setStock] = useState(8),
    [slots, setSlots] = useState([false, true, false]);
  const id = demos[tab][0],
    deals = [
      ["Maple Studio", 12900],
      ["Bay Retail", 19900],
      ["Kloof Foods", 8900],
    ] as const;
  function reset() {
    setStages([0, 1, 2]);
    setStock(8);
    setSlots([false, true, false]);
  }
  return (
    <section id="demos">
      <small>Interactive demos / Sample data</small>
      <h2>Try a day in the business</h2>
      <div className="switches">
        {demos.map(([, Icon, t], i) => (
          <button key={t} aria-pressed={i === tab} onClick={() => setTab(i)}>
            <Icon size={18} /> {t}
          </button>
        ))}
      </div>
      <div className="systemLab">
        <div>
          <small>TECHAVEN / Demo</small>
          <h3 aria-live="polite">
            {tab === 0
              ? money(
                  deals.reduce(
                    (n, [, p], i) => n + (stages[i] === 2 ? p : 0),
                    0,
                  ),
                ) + " won"
              : tab === 1
                ? stock + " in stock"
                : slots.filter((x) => !x).length +
                  (slots.filter((x) => !x).length === 1
                    ? " slot available"
                    : " slots available")}
          </h3>
          <p>
            {
              [
                "Change a lead’s stage to update the value of closed deals.",
                "Dispatch a filter kit or receive a shipment. The reorder alert appears at five units.",
                "Reserve or release a Tuesday consultation. No real appointment will be made.",
              ][tab]
            }
          </p>
          <button onClick={reset}>Reset demos</button>
        </div>
        <div>
          {tab === 0 ? (
            deals.map(([name, p], i) => (
              <label key={name}>
                <span>
                  {name}
                  <br />
                  {money(p)}
                </span>
                <select
                  aria-label={name + " stage"}
                  value={stages[i]}
                  onChange={(e) =>
                    setStages(
                      stages.map((v, j) =>
                        i === j ? Number(e.target.value) : v,
                      ),
                    )
                  }
                >
                  {["New", "Quoted", "Won", "Lost"].map((x, k) => (
                    <option key={x} value={k}>
                      {x}
                    </option>
                  ))}
                </select>
              </label>
            ))
          ) : tab === 1 ? (
            <>
              <h3>Filter kit · FK-21</h3>
              <p role="status">
                {stock <= 5 ? "Reorder required" : "Above reorder level"}
              </p>
              <button disabled={!stock} onClick={() => setStock(stock - 1)}>
                Dispatch 1
              </button>{" "}
              <button onClick={() => setStock(stock + 10)}>Receive 10</button>
            </>
          ) : (
            slots.map((taken, i) => (
              <div className="slot" key={i}>
                <span>{["09:00", "11:30", "14:00"][i]} SAST</span>
                <button
                  aria-pressed={taken}
                  onClick={() =>
                    setSlots(slots.map((v, j) => (i === j ? !v : v)))
                  }
                >
                  {taken ? "Release" : "Reserve"}
                </button>
              </div>
            ))
          )}
        </div>
      </div>
      <Link className="btn" href={"/builder?base=" + id}>
        Configure {catalog[id][1].toLowerCase()} · {money(catalog[id][2])}{" "}
        <ArrowUpRight size={17} />
      </Link>
    </section>
  );
}
export default function Page() {
  return (
    <div className="wrap studio systems">
      <div className="mast">
        <div>
          <small>TECHAVEN / Software development</small>
          <Headline>Business Systems</Headline>
          <p>
            Give your team one place to follow a sale, check stock or schedule
            work. Start with the task that takes the most time today.
          </p>
          <div className="actions">
            <a href="#demos" className="btn">
              Try the demos
            </a>
            <a href="#rates" className="quiet">
              See system prices
            </a>
          </div>
        </div>
        <div
          className="editorial"
          role="img"
          aria-label="Business reporting and analytics"
          style={{
            backgroundImage: "url(/images/editorial1.jpg)",
            backgroundPosition: "left bottom",
          }}
        />
      </div>
      <Lab />
      <section id="rates">
        <small>Project pricing / ZAR</small>
        <h2>Choose your starting system</h2>
        <p>
          Select a system to build an estimate. We confirm migration,
          integrations, user access and ongoing costs before issuing a
          quotation.
        </p>
        {ids.map((i) => (
          <article className="pair" key={i}>
            <h3>
              {catalog[i][1]}
              {i === 11 ? " (CRM)" : ""}
            </h3>
            <p>{catalog[i][3]}</p>
            <Link
              aria-label={"Configure " + catalog[i][1]}
              href={"/builder?base=" + i}
            >
              From <strong>{money(catalog[i][2])}</strong>{" "}
              <ArrowUpRight size={18} />
            </Link>
          </article>
        ))}
      </section>
      <section>
        <h2>Connecting several departments?</h2>
        <p>
          Bring a sample spreadsheet or describe one process that crosses teams.
          We’ll map who enters information, who approves it and what each team
          needs to see.
        </p>
        <Link className="btn" href="/consultation?service=Business%20Systems">
          Discuss your workflow
        </Link>
      </section>
    </div>
  );
}
