import Link from "next/link";
import routes from "@/data/routes.json";
export const metadata = routes["experiences"];
import { Headline } from "@/components/marketing/shared";
import { Gallery } from "@/components/layout/interactive";
export default function Page() {
  return (
    <>
      <div className="wrap mast">
        <div>
          <div className="tag">Solutions</div>
          <Headline>Digital experiences</Headline>
          <p>
            Give customers an easy way to discover, compare and purchase your
            services.
          </p>
          <div className="actions">
            <Link
              className="btn"
              href="/consultation?service=Digital%20experiences"
            >
              Book a consultation
            </Link>
          </div>
        </div>
        <Gallery
          label="Digital experiences photos"
          slides={[
            [
              "Architectural website design review",
              'url("/images/editorial0.jpg")',
              "left top",
            ],
            [
              "Skincare storefront on a laptop",
              'url("/images/editorial0.jpg")',
              "right top",
            ],
            [
              "Fragrance campaign production",
              'url("/images/editorial1.jpg")',
              "right bottom",
            ],
          ]}
        />
      </div>
      <div className="wrap directory">
        <div className="entry portfolio">
          <Link href="/websites">
            <h3>Website development</h3>
          </Link>
          <Gallery
            label="Website development photos"
            slides={[
              [
                "Architectural website design review",
                'url("/images/editorial0.jpg")',
                "left top",
              ],
              [
                "Contemporary coastal residence",
                'url("/images/editorial2.jpg")',
                "right top",
              ],
              [
                "Skincare storefront on a laptop",
                'url("/images/editorial0.jpg")',
                "right top",
              ],
            ]}
          />
          <Link href="/websites">
            <p>
              Turn mobile visits into quote requests with a fast, editable
              website.
            </p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/stores">
            <h3>E-commerce</h3>
          </Link>
          <Gallery
            label="E-commerce photos"
            slides={[
              [
                "Skincare storefront on a laptop",
                'url("/images/editorial0.jpg")',
                "right top",
              ],
              [
                "Boutique owner packing an order",
                'url("/images/editorial3.jpg")',
                "right bottom",
              ],
              [
                "Fragrance campaign production",
                'url("/images/editorial1.jpg")',
                "right bottom",
              ],
            ]}
          />
          <Link href="/stores">
            <p>
              Take orders online with a catalogue, secure checkout and stock
              tracking.
            </p>
          </Link>
        </div>
        <div className="entry portfolio">
          <Link href="/care">
            <h3>Website maintenance</h3>
          </Link>
          <Gallery
            label="Website maintenance photos"
            slides={[
              ["Server cabinets", 'url("/images/editorial1.jpg")', "right top"],
              [
                "Developer reviewing code",
                'url("/images/editorial1.jpg")',
                "left top",
              ],
              [
                "Architectural website design review",
                'url("/images/editorial0.jpg")',
                "left top",
              ],
            ]}
          />
          <Link href="/care">
            <p>
              Keep your site updated with backup checks and a plain-language
              report.
            </p>
          </Link>
        </div>
      </div>
    </>
  );
}
