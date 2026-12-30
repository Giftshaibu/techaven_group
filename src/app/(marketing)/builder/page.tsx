import { estimateCodes } from "@/lib/currency";
import routes from "@/data/routes.json";
export const metadata = routes["builder"];
import { Planner } from "@/components/builder/planner";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = (key: string) =>
    typeof params[key] === "string" ? params[key] : "";
  return <Planner estimateCodes={estimateCodes} initial={query("base")} />;
}
