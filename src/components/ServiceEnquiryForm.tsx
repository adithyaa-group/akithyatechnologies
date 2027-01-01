"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { track } from "@/lib/analytics";
import { enquirySchema, fieldErrors, type FieldErrors } from "@/lib/enquiry-schema";
import type { EnquiryType } from "@/lib/enquiry-types";
import { newReferenceId } from "@/lib/reference";
import { sendEnquiry } from "@/lib/web3forms";

type Option = { group: string; items: string[] };
type Props = {
  title: string;
  slug: string;
  kind?: "Service" | "Education" | "Projects";
  type?: EnquiryType;
  typeOptions?: EnquiryType[];
  path?: string;
  basePath?: string;
  options?: Option[];
  optionLabel?: string;
};

export default function ServiceEnquiryForm({ title, slug, kind = "Service", type, typeOptions, path: fixedPath, basePath, options, optionLabel }: Props) {
  const path = fixedPath ?? `${basePath ?? (kind === "Service" ? "/services" : "/education")}/${slug}`;
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState("");
  const [reference, setReference] = useState("");
  const started = useRef(false);

  function onStart() {
    if (started.current) return;
    started.current = true;
    track("form_start", { form_id: "service_enquiry", enquiry_type: title });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const item = String(data.get("item") ?? "");
    const interest = item ? `${title} - ${item}` : title;
    const parsed = enquirySchema.safeParse({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      type: typeOptions ? (String(data.get("ptype") ?? "") as EnquiryType) : type ?? (title as EnquiryType),
      interest,
      organization: String(data.get("organization") ?? ""),
      subject: `${kind} enquiry: ${title}`,
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
    });

    setFailure("");
    if (!parsed.success) {
      const next = fieldErrors(parsed.error);
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      track("form_submit_error", { error_category: "validation" });
      return;
    }
    setErrors({});
    setState("sending");

    const referenceId = newReferenceId();
    try {
      const result = await sendEnquiry(parsed.data, {
        referenceId,
        sourcePage: path,
        botcheck: data.get("botcheck") === "on",
        formName: `${kind} page enquiry: ${title}`,
        kind,
        item,
      });
      if (result.ok) {
        setReference(referenceId);
        setState("sent");
        track("form_submit_success", { form_id: "service_enquiry", enquiry_type: title, source_page: path });
        return;
      }
      setState("idle");
      setFailure(
        result.status === 429
          ? "Too many enquiries from this connection. Please try again later."
          : "We could not send your enquiry. Please try again later.",
      );
      track("form_submit_error", { error_category: `http_${result.status}` });
    } catch {
      setState("idle");
      setFailure("We could not send your enquiry. Check your connection and try again.");
      track("form_submit_error", { error_category: "network" });
    }
  }

  if (state === "sent") {
    return (
      <div className="notice notice-success" role="status">
        <h2>Enquiry sent</h2>
        <p>Thank you. Our team will contact you about {title}.</p>
        <p>
          Your reference number is <strong className="mono">{reference}</strong>. Please quote it if you contact us about this enquiry.
        </p>
      </div>
    );
  }

  const field = (name: keyof FieldErrors) => ({
    id: `svc-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `svc-${name}-error` : undefined,
  });
  const error = (name: keyof FieldErrors) =>
    errors[name] && <p className="field-error" id={`svc-${name}-error`}>{errors[name]}</p>;

  return (
    <form className="form" method="post" onSubmit={onSubmit} onFocus={onStart} noValidate>
      <div className="field">
        <label htmlFor="svc-service">{kind === "Service" ? "Service" : kind === "Projects" ? "Enquiry about" : "Program"}</label>
        <input id="svc-service" value={title} readOnly />
      </div>
      {typeOptions && (
        <div className="field">
          <label htmlFor="svc-ptype">Project type</label>
          <select id="svc-ptype" name="ptype" defaultValue={typeOptions[0]}>
            {typeOptions.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      )}
      {options && options.length > 0 && (
        <div className="field">
          <label htmlFor="svc-item">{optionLabel ?? "Interested in"} <span>(optional)</span></label>
          <select id="svc-item" name="item" defaultValue="">
            <option value="">Not sure yet</option>
            {options.map((group) => (
              <optgroup key={group.group} label={group.group}>
                {group.items.map((entry) => <option key={entry} value={entry}>{entry}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
      )}
      <div className="field">
        <label htmlFor="svc-name">Full name</label>
        <input {...field("name")} id="svc-name" autoComplete="name" required maxLength={80} />
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor="svc-email">Email</label>
        <input {...field("email")} id="svc-email" type="email" autoComplete="email" required maxLength={120} />
        {error("email")}
      </div>
      <div className="field">
        <label htmlFor="svc-phone">Phone</label>
        <input {...field("phone")} id="svc-phone" type="tel" autoComplete="tel" required maxLength={20} />
        {error("phone")}
      </div>
      <div className="field">
        <label htmlFor="svc-organization">Organisation or college <span>(optional)</span></label>
        <input {...field("organization")} id="svc-organization" autoComplete="organization" maxLength={120} />
        {error("organization")}
      </div>
      <div className="field">
        <label htmlFor="svc-message">What do you need?</label>
        <textarea {...field("message")} id="svc-message" rows={5} required maxLength={2000} />
        {error("message")}
      </div>
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="field">
        <label className="check">
          <input {...field("consent")} id="svc-consent" type="checkbox" required />
          <span>I agree to be contacted about this enquiry and have read the <Link href="/privacy">privacy notice</Link>.</span>
        </label>
        {error("consent")}
      </div>
      {failure && <p className="notice notice-error" role="alert">{failure}</p>}
      <button type="submit" className="button" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Enquire Now"}
      </button>
    </form>
  );
}
