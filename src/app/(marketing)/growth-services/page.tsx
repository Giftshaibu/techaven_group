import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["growth-services"];
import { Headline } from "@/components/marketing/shared";
import { Gallery } from "@/components/layout/interactive";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <div className="tag">Solutions</div>
          <Headline>Digital growth</Headline>
          <p>
            Connect paid traffic to qualified enquiries and completed sales.
          </p>
          <div className="actions">
            <Link className="btn" href="/consultation?service=Digital%20growth">
              Book a consultation
            </Link>
          </div>
        </div>
        <Gallery
          label="Digital growth photos"
          slides={[
            [
              "Leather handbag campaign shoot",
              'url("/images/editorial0.jpg")',
              "left bottom",
            ],
            [
              "Fragrance campaign production",
              'url("/images/editorial1.jpg")',
              "right bottom",
            ],
            [
              "Campaign performance review",
              'url("/images/editorial1.jpg")',
              "left bottom",
            ],
          ]}
        />
      </div>
      <div className="wrap directory">
        <div className="entry portfolio">
          <Link href="/advertising">
            <h3>Digital advertising</h3>
          </Link>
          <Gallery
            label="Digital advertising photos"
            slides={[
              [
                "Leather handbag campaign shoot",
                'url("/images/editorial0.jpg")',
                "left bottom",
              ],
              [
                "Fragrance campaign production",
                'url("/images/editorial1.jpg")',
                "right bottom",
              ],
              [
                "Campaign performance review",
                'url("/images/editorial1.jpg")',
                "left bottom",
              ],
            ]}
          />
          <Link href="/advertising">
            <p>
              Reach buyers on Google, Facebook and Instagram and track qualified
              enquiries.
            </p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/google">
            <h3>Google Ads</h3>
          </Link>
          <Gallery
            label="Google Ads photos"
            slides={[
              [
                "Campaign performance review",
                'url("/images/editorial1.jpg")',
                "left bottom",
              ],
              [
                "Leather handbag campaign shoot",
                'url("/images/editorial0.jpg")',
                "left bottom",
              ],
              [
                "Colleagues planning a workflow",
                'url("/images/editorial0.jpg")',
                "right bottom",
              ],
            ]}
          />
          <Link href="/google">
            <p>
              Reach people searching for your service in the areas you cover.
            </p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/meta">
            <h3>{"Facebook & Instagram Ads"}</h3>
          </Link>
          <Gallery
            label="Facebook & Instagram Ads photos"
            slides={[
              [
                "Fragrance campaign production",
                'url("/images/editorial1.jpg")',
                "right bottom",
              ],
              [
                "Leather handbag campaign shoot",
                'url("/images/editorial0.jpg")',
                "left bottom",
              ],
              [
                "Boutique owner packing an order",
                'url("/images/editorial3.jpg")',
                "right bottom",
              ],
            ]}
          />
          <Link href="/meta">
            <p>Show nearby customers what your team can deliver.</p>
          </Link>
        </div>
      </div>
    </>
  );
}
