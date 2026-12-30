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

  const paths: [string, number, number, string, string][] = [
    [
      "Win enquiries",
      3,
      0,
      "left top",
      "Help someone choose a service, share their requirements and reach your sales team with a useful brief.",
    ],
    [
      "Sell online",
      41,
      0,
      "right top",
      "Plan the path from product comparison to payment, delivery and the next order.",
    ],
    [
      "Design a product",
      52,
      4,
      "right top",
      "Test a clickable prototype with your team before committing to development.",
    ],
    [
      "Connect operations",
      42,
      0,
      "right bottom",
      "Follow one order through your team. Connect quotes, invoice status and client updates.",
    ],
    [
      "Improve an existing site",
      70,
      1,
      "left bottom",
      "Identify the steps where customers leave and prioritise changes to forms, navigation and checkout.",
    ],
  ];
  const [name, id, image, pos, copy] = paths[active];
  return (
    <div className="wrap studio">
      <div className="mast">
        <div>
          <small>TECHAVEN / Website development</small>
          <Headline>What happens after the click?</Headline>
          <p>
            We design websites around the work your customers need to get done.
            Start with one action and follow it through to your team.
          </p>
          <div className="actions">
            <Link className="btn" href="/builder">
              Build an estimate
            </Link>
            <Link className="quiet" href="/studies">
              See live projects
            </Link>
          </div>
        </div>
        <div
          className="editorial"
          style={{
            backgroundImage: "url(/images/editorial4.jpg)",
            backgroundPosition: "left bottom",
          }}
        />
      </div>
      <section>
        <h2>Choose a customer journey</h2>
        <div className="switches">
          {paths.map(([t], i) => (
            <button key={t} aria-pressed={i === active} onClick={() => set(i)}>
              {t}
            </button>
          ))}
        </div>
        <div className="spread" aria-live="polite">
          <div
            className="editorial"
            style={{
              backgroundImage: "url(/images/editorial" + image + ".jpg)",
              backgroundPosition: pos,
            }}
          />
          <div>
            <small>0{active + 1} / 05</small>
            <h2>{name}</h2>
            <p>{copy}</p>
            <p>{c[id][3]}</p>
            {rate(id)}
          </div>
        </div>
      </section>
      <section>
        <small>Selected work / Live</small>
        <h2>Two different ways to buy</h2>
        <div className="spread">
          {["Bibu Supply", "Grandline Auto"].map((t, i) => (
            <Link className="projectPanel" key={t} href={"/studies#site" + i}>
              <img
                src={i ? "/images/grandline.svg" : "/images/bibu.png"}
                alt=""
              />
              <h3>{t} </h3>
              {i
                ? "Search a vehicle inventory by budget"
                : "Choose a digital gift card for instant delivery"}
            </Link>
          ))}
        </div>
      </section>
      <section>
        <h2>Plan the investment</h2>
        <p>
          Starting prices in rand. Choose a build to see its scope and add
          features.
        </p>
        <div className="switches">
          {[0, 1, 2, 3, 39, 40, 41, 42, 75].map((i) => (
            <div key={i}>{rate(i)}</div>
          ))}
        </div>
        <Link href="/pricing#premium">
          Compare standard and advanced packages{" "}
        </Link>
      </section>
      <section>
        <h2>Choose the platform by who runs it</h2>
        {(
          [
            [
              "Publishing",
              [58, 61, 63],
              "For teams updating pages, articles and campaigns.",
            ],
            [
              "Commerce",
              [59, 60, 66, 67],
              "For product catalogues, seller accounts and repeat billing.",
            ],
            [
              "Custom experiences",
              [62, 64, 65],
              "For bespoke interfaces, regional content and internal integrations.",
            ],
          ] as [string, number[], string][]
        ).map(([t, ids, d]) => (
          <div className="pair" key={t}>
            <h3>{t}</h3>
            <p>{d}</p>
            <div>
              {ids.map((i) => (
                <div key={i}>{rate(i)}</div>
              ))}
            </div>
          </div>
        ))}
      </section>
      <section>
        <small>Our process</small>
        <h2>From brief to handover</h2>
        {[
          "Discovery / Define the customer action and business goal.",
          "Scope / Agree features, exclusions and a written price.",
          "Architecture / Map pages, data and integrations.",
          "Wireframes / Walk through the mobile journey.",
          "Design / Approve visual direction and key screens.",
          "Development / Connect content, forms and systems.",
          "Testing / Check devices, accessibility and error states.",
          "Launch / Verify tracking, redirects and live enquiries.",
          "Handover / Train editors and agree support responsibilities.",
        ].map((t, i) => (
          <div key={t} className="pair">
            <small>0{i + 1}</small>
            <h3>{t.split(" / ")[0]}</h3>
            <p>{t.split(" / ")[1]}</p>
          </div>
        ))}
      </section>
      <section>
        <h2>Before you start</h2>
        {[
          [
            "Can we start with strategy?",
            "Yes. Choose a website assessment, competitor analysis or roadmap from Strategy on the pricing page.",
          ],
          [
            "Will you replace our existing site?",
            "We can review the current site first and scope a targeted update, migration or full rebuild.",
          ],
          [
            "How long will it take?",
            "We confirm milestones after reviewing content readiness, approvals and integration access.",
          ],
          [
            "What costs recur?",
            "Ask us to itemise hosting, domains, licences and payment fees. Website care is optional from R599 per month.",
          ],
          [
            "Can we sell internationally?",
            "Confirm your target currencies, shipping regions and merchant account eligibility during discovery.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <div className="actions">
          <Link className="btn" href="/guides">
            Project planning guides
          </Link>
          <Link href="/consultation?service=Website">
            Discuss your project{" "}
          </Link>
        </div>
      </section>
    </div>
  );
}
