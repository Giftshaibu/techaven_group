import Link from "next/link";
import { ContactLines } from "@/components/marketing/shared";
import { BackToTop } from "@/components/layout/interactive";
export function Footer() {
  return (
    <footer className="endcap">
      <div className="wrap bottomwrap">
        <div className="invitation">
          <div>
            <small>TECHAVEN GROUP   /   SOUTH AFRICA</small>
            <h2>
              Let’s talk about
              <br />
              your next project.
            </h2>
          </div>
          <div>
            <Link className="btn" href="/consultation">
              Request a consultation
            </Link>
            <ContactLines />
          </div>
        </div>
        <div className="map">
          <div>
            <h3>Solutions</h3>
            <Link href="/systems">Business Systems</Link>
            <Link href="/engineering">Software engineering</Link>
            <Link href="/experiences">Digital experiences</Link>
            <Link href="/intelligence">{"AI & business intelligence"}</Link>
            <Link href="/growth-services">Digital growth</Link>
            <Link href="/advisory">Technology advisory</Link>
            <Link href="/solutions">All services</Link>
          </div>
          <div>
            <h3>Industries</h3>
            <Link href="/construction">Construction</Link>
            <Link href="/property">Real estate</Link>
            <Link href="/solar">{"Solar & electrical"}</Link>
            <Link href="/logistics">Logistics</Link>
            <Link href="/tourism">{"Tourism & hospitality"}</Link>
            <Link href="/professional">Professional services</Link>
            <Link href="/finance">Finance</Link>
            <Link href="/ecommerce">E-commerce</Link>
          </div>
          <div>
            <h3>Premium</h3>
            <Link href="/executive">Executive</Link>
            <Link href="/growth">Growth+</Link>
            <Link href="/commerce-pro">Commerce Pro</Link>
            <Link href="/transformation">Digital Transformation</Link>
            <Link href="/pricing#premium">Compare packages</Link>
            <Link href="/pricing">All pricing</Link>
          </div>
          <div>
            <h3>Company</h3>
            <Link href="/about">About TECHAVEN</Link>
            <Link href="/products">Products</Link>
            <Link href="/work">Our work</Link>
            <Link href="/resources">{"Insights & FAQs"}</Link>
            <Link href="/profile">Company profile</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div className="signature">
          <Link className="logo" href="/">
            <img src="/logos/logowhite.png" alt="Techaven Group" width="165" />
          </Link>
          <small>© 2026 TECHAVEN GROUP</small>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/invoices">Sample invoices</Link>
          <Link href="/audit">Website check</Link>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
