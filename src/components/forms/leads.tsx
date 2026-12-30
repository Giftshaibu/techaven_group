"use client";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import Link from "next/link";
import { catalog, whatsapp, zar } from "@/lib/catalog";
import type { Estimate } from "@/lib/estimate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import choices from "@/data/consultation.json";
import { QuotePreview } from "@/components/billing/quote-preview";
import { Headline, Section } from "@/components/marketing/shared";

const endpoint =
  "https://techaven-billing-za.glacialounce8.chatgpt.site/api/leads";
const schema = z
  .object({
    name: z.string().trim().min(1, "Enter your name"),
    contact: z.string(),
    email: z.string(),
    phone: z.string(),
    consent: z.literal("on"),
  })
  .superRefine((v, ctx) => {
    if (
      (v.contact !== "WhatsApp" || v.email) &&
      !z.email().safeParse(v.email).success
    )
      ctx.addIssue({ code: "custom", message: "Enter a valid email address." });
    if (["Phone", "WhatsApp"].includes(v.contact) && !v.phone.trim())
      ctx.addIssue({
        code: "custom",
        message: "Enter your phone number with country code.",
      });
  });
const response = z.object({
  saved: z.literal(true),
  reference: z.string().optional(),
});
type Fields = {
  name: string;
  email: string;
  company: string;
  phone: string;
  country: string;
  industry: string;
  service: string;
  budget: string;
  timeline: string;
  contact: string;
  brief: string;
  website: string;
  consent: boolean;
};

export function Consultation({
  estimate,
  service = "",
  brief = "",
}: {
  estimate?: Estimate;
  service?: string;
  brief?: string;
}) {
  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<Fields>({ defaultValues: { service, brief, contact: "Email" } });
  const [error, setError] = useState(""),
    [receipt, setReceipt] = useState("");
  const contact = useWatch({ control, name: "contact" }),
    formal = !!estimate;
  const submit = handleSubmit(async (fields) => {
    const body = new URLSearchParams();
    for (const [name, value] of Object.entries(fields))
      if (value != null && value !== false)
        body.set(name, value === true ? "on" : String(value));
    if (estimate) {
      body.set("service", "Custom project estimate");
      body.set("brief", estimate.summary);
      body.set("budget", zar(estimate.total));
      body.set("plan", JSON.stringify(estimate.plan));
    }
    const check = schema.safeParse(Object.fromEntries(body));
    if (!check.success) {
      setError(check.error.issues[0].message);
      return;
    }
    setError("");
    try {
      const result = await fetch(endpoint, {
        method: "POST",
        credentials: "omit",
        body,
      });
      if (!result.ok) throw Error();
      const { reference } = response.parse(await result.json());
      setReceipt(
        formal
          ? "Request received. " +
              (reference ? "Your reference is " + reference + ". " : "") +
              "TECHAVEN will review the scope and reply via " +
              fields.contact +
              "."
          : "Request received. We’ll contact you to confirm a time.",
      );
    } catch {
      setError(
        "Delivery could not be confirmed. Check your details and retry or contact us on WhatsApp.",
      );
    }
  });
  if (receipt) return <p role="status">{receipt}</p>;
  return (
    <form className="lead" onSubmit={submit}>
      <label>
        {formal ? "Your name" : "Full name"}
        <Input required maxLength={formal ? 90 : 100} {...register("name")} />
      </label>
      <label>
        Company (optional)
        <Input {...register("company")} />
      </label>
      {formal && (
        <label>
          Reply via
          <select {...register("contact")}>
            <option>Email</option>
            <option>WhatsApp</option>
          </select>
        </label>
      )}
      <label>
        {formal ? "Email" : "Business email"}
        <Input
          type="email"
          required={!formal || contact !== "WhatsApp"}
          maxLength={formal ? 140 : undefined}
          {...register("email")}
        />
      </label>
      <label>
        Phone or WhatsApp with country code
        <Input
          type="tel"
          maxLength={formal ? 24 : undefined}
          required={["Phone", "WhatsApp"].includes(contact)}
          {...register("phone")}
        />
      </label>
      {!formal && (
        <>
          <label>
            Country
            <Input {...register("country")} defaultValue="South Africa" />
          </label>
          <label>
            Industry
            <select {...register("industry")}>
              <option value="">Choose industry</option>
              {choices.industry.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label>
            Project type
            <Input {...register("service")} required list="services" />
          </label>
          <datalist id="services">
            {choices.service.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </datalist>
          {(["budget", "timeline", "contact"] as const).map((key, i) => (
            <label key={key}>
              {["Project budget", "Preferred timeline", "Preferred contact"][i]}
              <select {...register(key)}>
                {choices[key].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
          ))}
          <label className="wide">
            Project description and preferred meeting times
            <Textarea {...register("brief")} required maxLength={2000} />
          </label>
          <input hidden {...register("website")} />
        </>
      )}
      <label className="wide">
        <input type="checkbox" {...register("consent")} required />{" "}
        {formal
          ? "Send my selections and contact details to TECHAVEN for follow-up."
          : "I agree that TECHAVEN can store these details and contact me about my project."}{" "}
        <Link href="/privacy">Privacy notice</Link>
      </label>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting
          ? "Sending…"
          : formal
            ? "Submit request"
            : "Request consultation"}
      </Button>
      {error && (
        <p className="wide" role="alert">
          {error} <a href={whatsapp(estimate?.summary || "")}>Open WhatsApp</a>
        </p>
      )}
    </form>
  );
}

export function QuickQuote({ initial = "" }: { initial?: string }) {
  const [pack, select] = useState(catalog[Number(initial)] ? initial : "");
  const [brief, setBrief] = useState({
    name: "",
    email: "",
    text: "",
    notes: "",
  });
  const [preview, setPreview] = useState(false);
  const item = catalog[+pack];
  const scope =
    pack && item
      ? "Starting rate · " +
        item[0] +
        " · " +
        item[1] +
        " · " +
        zar(item[2]) +
        (pack === "14" ? " monthly" : "")
      : "We will scope the work first.";
  if (preview)
    return (
      <QuotePreview
        brief={{
          ...brief,
          item: pack && item ? [item[1], item[2]] : undefined,
          monthly: pack === "14",
        }}
        edit={() => {
          setPreview(false);
          requestAnimationFrame(() =>
            document.getElementById("quote-package")?.focus(),
          );
        }}
      />
    );
  return (
    <>
      <div className="intro wrap">
        <div className="tag">Project enquiry</div>
        <Headline>Get a free quote</Headline>
        <p>
          Select a package to see its starting price. Review your brief before
          sending it on WhatsApp. This page does not send your details
          automatically.
        </p>
      </div>
      <Section>
        <h2>Project details</h2>
        <Link className="btn" href="/builder">
          Prefer to choose features? Build a quote
        </Link>
        <form
          className="quick"
          onSubmit={(e) => {
            e.preventDefault();
            const d = new FormData(e.currentTarget);
            const text = [
              "TECHAVEN GROUP — Quote request",
              scope,
              d.get("name"),
              d.get("email"),
              d.get("brief"),
            ].join("\n");
            setBrief({
              name: String(d.get("name")),
              email: String(d.get("email")),
              text,
              notes: String(d.get("brief")),
            });
            setPreview(true);
          }}
        >
          <label>
            Package
            <select
              id="quote-package"
              value={pack}
              onChange={(e) => select(e.target.value)}
            >
              <option value="">Help me choose</option>
              {catalog.map(([g, n, p], i) => (
                <option key={i} value={i}>
                  {g} · {n} · {zar(p)}
                </option>
              ))}
            </select>
          </label>
          <p>{scope}</p>
          <label>
            Name or business
            <Input
              required
              name="name"
              maxLength={100}
              defaultValue={brief.name}
            />
          </label>
          <label>
            Reply email
            <Input
              required
              name="email"
              type="email"
              defaultValue={brief.email}
            />
          </label>
          <label>
            What do you need? Include your budget, area and preferred date.
            <Textarea
              required
              name="brief"
              rows={5}
              defaultValue={brief.notes}
            />
          </label>
          <Button>Review quote request</Button>
        </form>
      </Section>
    </>
  );
}
