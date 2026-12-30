import routes from "@/data/routes.json";
export const metadata = routes["quote"];
import { QuickQuote } from "@/components/forms/leads";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = (key: string) =>
    typeof params[key] === "string" ? params[key] : "";
  return <QuickQuote initial={query("p")} />;
}
