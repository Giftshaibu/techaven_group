import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["guides"];
import { Headline } from "@/components/marketing/shared";
import { catalog as c } from "@/lib/catalog";
const rate = (i: number) => (
  <Link className="quiet" href={"/builder?base=" + i}>
    {c[i][1]} · R{c[i][2].toLocaleString("en-US")}{" "}
  </Link>
);
export default function Page() {
  return (
    <div className="wrap studio">
      <Headline>Project planning guides</Headline>
      {[
        [
          "Prepare a website brief",
          "List the three questions your buyers ask most. Assign each a page, a next action and a team member who will handle the enquiry. Collect approved photos and copy for those pages.",
          46,
        ],
        [
          "Scope an online store",
          "Prepare a sample product with variants, stock counts and delivery rules. Walk through a successful order, a failed payment and a refund before choosing a platform.",
          59,
        ],
        [
          "Decide what to automate",
          "Trace one recent enquiry through quotation and payment. Mark every place your team copied information between systems. Start with the most frequent repeat task.",
          9,
        ],
      ].map(([t, d, i]) => (
        <section key={t}>
          <h2>{t}</h2>
          <p>{d}</p>
          {rate(Number(i))}
        </section>
      ))}
      <Link className="btn" href="/builder">
        Build your estimate
      </Link>
    </div>
  );
}
