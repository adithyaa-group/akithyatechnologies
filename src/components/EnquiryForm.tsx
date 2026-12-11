"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { track } from "@/lib/analytics";
import { enquirySchema, fieldErrors, type FieldErrors } from "@/lib/enquiry-schema";
import { sendEnquiry } from "@/lib/web3forms";

type Group = { label: string; options: { slug: string; label: string }[] };

export default function EnquiryForm({ groups, selected }: { groups: Group[]; selected: string }) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState("");
  const started = useRef(false);

  function onStart() {
    if (started.current) return;
    started.current = true;
    track("form_start", { form_id: "enquiry", course_code: selected });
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
    const body = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      course: String(data.get("course") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
    };

    setFailure("");
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) return showErrors(form, fieldErrors(parsed.error));
    setErrors({});
    setState("sending");

    const selectedOption = groups.flatMap((group) => group.options).find((option) => option.slug === body.course);

    try {
      const result = await sendEnquiry(parsed.data, selectedOption?.label ?? "General enquiry", data.get("botcheck") === "on");
      if (result.ok) {
        setState("sent");
        track("form_submit_success", { form_id: "enquiry", course_code: body.course, source_page: "/contact" });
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
        <Link href="/courses" className="button">Back to courses</Link>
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

  return (
    <form className="form" method="post" onSubmit={onSubmit} onFocus={onStart} noValidate>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input {...field("name")} autoComplete="name" required maxLength={80} />
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input {...field("email")} type="email" autoComplete="email" required maxLength={120} />
        {error("email")}
      </div>
      <div className="field">
        <label htmlFor="phone">Phone <span>(optional)</span></label>
        <input {...field("phone")} type="tel" autoComplete="tel" maxLength={20} />
        {error("phone")}
      </div>
      <div className="field">
        <label htmlFor="course">Course of interest</label>
        <select {...field("course")} defaultValue={selected}>
          <option value="">General enquiry</option>
          {groups.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.options.map((option) => (
                <option key={option.slug} value={option.slug}>{option.label}</option>
              ))}
            </optgroup>
          ))}
        </select>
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
