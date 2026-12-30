import routes from "@/data/routes.json";
export const metadata = routes["consultation"];
import { Headline, Section } from "@/components/marketing/shared";
import { Consultation } from "@/components/forms/leads";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = (key: string) =>
    typeof params[key] === "string" ? params[key] : "";
  return (
    <>
      <div className="intro wrap">
        <div className="tag">Project enquiry</div>
        <Headline>Let’s talk</Headline>
        <p>
          Request a 30-minute consultation. Our team will contact you to confirm
          a time.
        </p>
      </div>
      <Section>
        <h2>Tell us about your project</h2>
        <Consultation service={query("service")} brief={query("brief")} />
      </Section>
    </>
  );
}
