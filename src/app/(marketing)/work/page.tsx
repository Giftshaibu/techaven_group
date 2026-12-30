import Link from "next/link";
import { Estimator } from "@/components/demos/examples";
import routes from "@/data/routes.json";
export const metadata = routes["work"];
import { Headline, Section, CardGrid } from "@/components/marketing/shared";
import { SymbolIcon } from "@/components/icons";
export default function Page() {
  return (
    <>
      <Section>
        <Headline>Live projects</Headline>
        <div className="livework">
          <a
            className="project"
            href="https://www.bibusupply.store/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="brandpanel bibu">
              <span className="project-status published">
                <SymbolIcon name="Globe" size={16} />
                Live website
              </span>
              <img src="/images/bibu.png" alt="" />
              Bibu Supply
            </div>
            <small>Digital commerce</small>
            <h3>Bibu Supply</h3>
            <p>
              An online store for digital gift cards and subscriptions with
              instant delivery.
            </p>
            <b>
              Visit live website <SymbolIcon name="ExternalLink" size={16} />
            </b>
          </a>
          <a
            className="project"
            href="https://www.grandlineautomw.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="brandpanel grandline">
              <span className="project-status published">
                <SymbolIcon name="Globe" size={16} />
                Live website
              </span>
              <img src="/images/grandline.svg" alt="" />
            </div>
            <small>Automotive marketplace</small>
            <h3>Grandline Auto</h3>
            <p>
              A vehicle showroom in Malawi where buyers can browse cars, pickups
              and trucks by budget, new arrivals and price drops.
            </p>
            <b>
              Visit live website <SymbolIcon name="ExternalLink" size={16} />
            </b>
          </a>
        </div>
      </Section>
      <div className="intro wrap">
        <div className="tag">Interactive portfolio</div>
        <h2>Inside our projects</h2>
        <Link className="btn" href="/studies">
          Explore live case studies
        </Link>
        <p>
          Explore two live businesses, then try our interactive demos with
          sample data.
        </p>
      </div>
      <div className="showcase wrap">
        <div className="house">
          <div>
            Cape Build<span>Renovations</span>
          </div>
        </div>
        <div className="sample">
          <span className="project-status example">
            <SymbolIcon name="FlaskConical" size={16} />
            Demo
          </span>
          <h2>Estimate a renovation</h2>
          <p>
            Try a calculator your customers could use before requesting a quote.
          </p>
          <Estimator />
          <div className="amt">
            <Link href="/demo">Full calculator</Link>
          </div>
        </div>
      </div>
      <Section>
        <h2>Interactive demos</h2>
        <p>
          <Link className="quiet" href="/systems#demos">
            Business Systems · Try sales, stock and booking demos{" "}
          </Link>
        </p>
        <CardGrid>
          <article>
            <span className="project-status example">
              <SymbolIcon name="FlaskConical" size={16} />
              Demo
            </span>
            <h3>Veldray Solar · Website</h3>
            <p>
              Compare solar packages, estimate battery capacity and preview a
              quote request for a Johannesburg property.
            </p>
            <a className="btn" href="/veldray">
              Explore Veldray Solar
            </a>
          </article>
          <article>
            <span className="project-status example">
              <SymbolIcon name="FlaskConical" size={16} />
              Demo
            </span>
            <h3>Cape Build · Website</h3>
            <p>
              Open the renovation estimator on its own page and compare finish
              options.
            </p>
            <Link className="btn" href="/demo">
              Open estimator
            </Link>
          </article>
          <article>
            <span className="project-status example">
              <SymbolIcon name="FlaskConical" size={16} />
              Demo
            </span>
            <h3>Field Desk · Software</h3>
            <p>Move sample enquiries from new requests to won jobs.</p>
            <Link className="btn" href="/tracker">
              Try lead tracker
            </Link>
          </article>
          <article>
            <span className="project-status example">
              <SymbolIcon name="FlaskConical" size={16} />
              Demo
            </span>
            <h3>Campaign case study</h3>
            <p>Explore the effect of qualified leads on advertising costs.</p>
            <Link className="btn" href="/case">
              Explore model
            </Link>
          </article>
        </CardGrid>
      </Section>
    </>
  );
}
