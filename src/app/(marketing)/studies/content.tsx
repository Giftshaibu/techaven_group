"use client";
import Link from "next/link";
import { useState } from "react";
import { Headline } from "@/components/marketing/shared";
import { catalog as c } from "@/lib/catalog";
const rate = (i: number) => (
  <Link className="quiet" href={"/builder?base=" + i}>
    {c[i][1]} · R{c[i][2].toLocaleString("en-US")}{" "}
  </Link>
);
export default function Page() {
  const [active, set] = useState(0);
  return (
    <div className="wrap studio">
      <Headline>Inside two live projects</Headline>
      {[
        [
          "Bibu Supply",
          "www.bibusupply.store",
          "Digital commerce",
          "A gift card buyer needs to understand what they will receive before paying.",
          "Choose a gift card or subscription, review the offer and follow the checkout path to digital delivery.",
          "A similar store should make delivery terms visible before checkout.",
          4,
        ],
        [
          "Grandline Auto",
          "www.grandlineautomw.com",
          "Automotive · Malawi",
          "A vehicle buyer needs to narrow a large inventory to a realistic shortlist.",
          "Start with a budget, compare cars, pickups and trucks, then check new arrivals and price drops.",
          "For a similar catalogue, prioritise filters and vehicle details before asking for an enquiry.",
          3,
        ],
      ].map(([t, url, g, goal, path, lesson, id], i) => (
        <section key={t} id={"site" + i}>
          <small>Live website / {g}</small>
          <h2>{t}</h2>
          <div className="spread">
            <div className="projectPanel">
              <img
                src={i ? "/images/grandline.svg" : "/images/bibu.png"}
                alt={String(t)}
              />
              <p>{goal}</p>
              <a href={"https://" + url + "/"} target="_blank" rel="noopener">
                Visit live website{" "}
              </a>
            </div>
            <div>
              <h3>Customer journey</h3>
              <p>{path}</p>
              <p>{lesson}</p>
              {rate(Number(id))}
            </div>
          </div>
          <div className="switches">
            {["Desktop", "Mobile"].map((x, j) => (
              <button
                key={x}
                aria-pressed={active === 1 + i * 2 + j}
                onClick={() => set(1 + i * 2 + j)}
              >
                Load {x.toLowerCase()} preview
              </button>
            ))}
            <button onClick={() => set(0)}>Close preview</button>
          </div>
          {[1 + i * 2, 2 + i * 2].includes(active) && (
            <iframe
              title={String(t)}
              sandbox="allow-scripts allow-same-origin"
              referrerPolicy="no-referrer"
              src={"https://" + url + "/"}
              style={{
                width: active % 2 ? "100%" : "390px",
                maxWidth: "100%",
                height: 650,
                border: 0,
                display: "block",
                margin: "auto",
              }}
            />
          )}
        </section>
      ))}
    </div>
  );
}
