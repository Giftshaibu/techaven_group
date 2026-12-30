import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["pricing"];
import { Headline } from "@/components/marketing/shared";
import { Prices } from "@/components/pricing/prices";
export default function Page() {
  return (
    <>
      <div className="intro wrap">
        <div className="tag">TECHAVEN GROUP</div>
        <Headline>Pricing and packages</Headline>
        <p>
          Compare complete projects or choose an individual service. All rates
          are in South African rand. We confirm scope, taxes and total cost
          before work starts.
        </p>
      </div>
      <div className="wrap planlink">
        <Link className="btn" href="/builder">
          Build a custom estimate
        </Link>
      </div>
      <Prices />
    </>
  );
}
