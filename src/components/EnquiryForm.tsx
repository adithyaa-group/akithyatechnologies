"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { track } from "@/lib/analytics";
import { enquirySchema, fieldErrors, type FieldErrors } from "@/lib/enquiry-schema";
import { ENQUIRY_TYPES, typeHasInterest, type EnquiryType } from "@/lib/enquiry-types";
import { newReferenceId } from "@/lib/reference";
import { sendEnquiry } from "@/lib/web3forms";

type Group = { label: string; options: { value: string; label: string }[] };
type Props = { groups: Group[]; initialType: EnquiryType; initialInterest: string; source: string };

export default function EnquiryForm({ groups, initialType, initialInterest, source }: Props) {
  const [type, setType] = useState<EnquiryType>(initialType);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState("");
  const [reference, setReference] = useState("");
  const started = useRef(false);

  function onStart() {
    if (started.current) return;
    started.current = true;
    track("form_start", { form_id: "enquiry", enquiry_type: initialType });
  }

  function showErrors(form: HTMLFormElement, next: FieldErrors) {
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
    track("form_submit_error", { error_category: "validation" });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const interestValue = String(data.get("interest") ?? "");
    const interestLabel = groups.flatMap((g) => g.options).find((o) => o.value === interestValue)?.label ?? "";

    const parsed = enquirySchema.safeParse({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      type: String(data.get("type") ?? ""),
      interest: interestLabel,
      organization: String(data.get("organization") ?? ""),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
    });

    setFailure("");
    if (!parsed.success) return showErrors(form, fieldErrors(parsed.error));
    setErrors({});
    setState("sending");

    const referenceId = newReferenceId();
    try {
      const result = await sendEnquiry(parsed.data, { referenceId, sourcePage: source, botcheck: data.get("botcheck") === "on" });
      if (result.ok) {
        setReference(referenceId);
        setState("sent");
        track("form_submit_success", { form_id: "enquiry", enquiry_type: parsed.data.type, source_page: source });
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
        <p>Thank you. Our team will contact you using the details you gave.</p>
        <p>
          Your reference number is <strong className="mono">{reference}</strong>. Please quote it if you contact us about this enquiry.
        </p>
        <Link href="/" className="button">Back to home</Link>
      </div>
    );
  }

  const field = (name: keyof FieldErrors) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: keyof FieldErrors) =>
    errors[name] && <p className="field-error" id={`${name}-error`}>{errors[name]}</p>;

  const serviceLike = ENQUIRY_TYPES.indexOf(type) < 6;

  return (
    <form className="form" method="post" onSubmit={onSubmit} onFocus={onStart} noValidate>
      <div className="field">
        <label htmlFor="type">What is your enquiry about?</label>
        <select {...field("type")} value={type} onChange={(e) => setType(e.target.value as EnquiryType)}>
          {ENQUIRY_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        {error("type")}
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input {...field("name")} autoComplete="name" required maxLength={80} />
          {error("name")}
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input {...field("email")} type="email" autoComplete="email" required maxLength={120} />
          {error("email")}
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input {...field("phone")} type="tel" autoComplete="tel" required maxLength={20} />
          {error("phone")}
        </div>
        <div className="field">
          <label htmlFor="organization">Organisation or college <span>(optional)</span></label>
          <input {...field("organization")} autoComplete="organization" maxLength={120} />
          {error("organization")}
        </div>
      </div>
      {typeHasInterest(type) && (
        <div className="field">
          <label htmlFor="interest">{serviceLike ? "Service you are interested in" : "Course or service you are interested in"} <span>(optional)</span></label>
          <select {...field("interest")} defaultValue={initialInterest}>
            <option value="">Not sure yet</option>
            {groups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      )}
      <div className="field">
        <label htmlFor="subject">Subject <span>(optional)</span></label>
        <input {...field("subject")} maxLength={120} />
        {error("subject")}
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea {...field("message")} rows={5} required maxLength={2000} />
        {error("message")}
      </div>
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="field">
        <label className="check">
          <input {...field("consent")} type="checkbox" required />
          <span>I agree to be contacted about this enquiry and have read the <Link href="/privacy">privacy notice</Link>.</span>
        </label>
        {error("consent")}
      </div>
      {failure && <p className="notice notice-error" role="alert">{failure}</p>}
      <button type="submit" className="button" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
