import { NextResponse } from "next/server";
import { getCourse } from "@/lib/courses";
import { deliver } from "@/lib/deliver";
import { enquirySchema, fieldErrors } from "@/lib/enquiry-schema";
import { allow } from "@/lib/rate-limit";

const reply = (status: number, body: Record<string, unknown>) => NextResponse.json(body, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && URL.parse(origin)?.host !== host) return reply(403, { error: "Request blocked." });
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return reply(415, { error: "Unsupported request." });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const tooMany = { error: "Too many enquiries. Please try again in a few minutes." };
  if (!allow(`ip:${ip}`, 5, 10 * 60_000)) return reply(429, tooMany);

  const text = await request.text();
  if (text.length > 10_000) return reply(413, { error: "Message is too large." });

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(text);
  } catch {
    return reply(400, { error: "Invalid request." });
  }
  if (!body || typeof body !== "object") return reply(400, { error: "Invalid request." });

  if (body.website) return reply(200, { ok: true });

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return reply(422, { error: "Check the highlighted fields.", fields: fieldErrors(parsed.error) });
  }

  if (!allow("all", 100, 60 * 60_000)) return reply(429, tooMany);

  const { consent: _consent, course: slug, ...rest } = parsed.data;
  const course = getCourse(slug);
  const label = course ? [course.code, course.title].filter(Boolean).join(" - ") : "";
  const sent = await deliver({ ...rest, course: label, consentAt: new Date().toISOString() });

  if (!sent) return reply(503, { error: "We could not send your enquiry. Please try again later." });
  return reply(200, { ok: true });
}
