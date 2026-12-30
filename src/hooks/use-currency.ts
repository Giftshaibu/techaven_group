import { useState, useEffect, useSyncExternalStore } from "react";
import { conversion, type Rate } from "@/lib/currency";
function currency() {
  try {
    return localStorage.getItem("techavenCurrency") || "ZAR";
  } catch {
    return "ZAR";
  }
}
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  return () => window.removeEventListener("storage", update);
}
export function useCurrency(codes: string[]) {
  const saved = useSyncExternalStore(subscribe, currency, () => "ZAR");
  const [choice, select] = useState(""),
    [rates, setRates] = useState<Rate[]>([]),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    fetch("https://api.frankfurter.dev/v2/rates?base=ZAR", {
      signal: controller.signal,
      credentials: "omit",
      referrerPolicy: "no-referrer",
    })
      .then((res) => res.json())
      .then((rows) => {
        if (Array.isArray(rows))
          setRates(rows.filter((r) => r && typeof r.date === "string"));
      })
      .catch(() => {})
      .finally(() => {
        clearTimeout(timeout);
        setLoading(false);
      });
    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, [codes]);
  function change(value: string) {
    select(value);
    try {
      localStorage.setItem("techavenCurrency", value);
    } catch {}
  }
  const code = choice || (codes.includes(saved) ? saved : "ZAR");
  return { code, change, loading, ...conversion(code, rates) };
}
