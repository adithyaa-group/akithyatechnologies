import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

export type Lead = {
  name: string;
  email: string;
  phone: string;
  course: string;
  message: string;
  consentAt: string;
};

async function post(url: string, body: unknown, headers: Record<string, string> = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`${new URL(url).host} responded ${response.status}`);
  return response;
}

async function sendWebhook(url: string, lead: Lead) {
  const response = await post(url, lead);
  const text = await response.text();
  if (text.includes('"ok":false')) throw new Error("Webhook reported a failure");
}

async function sendEmail(apiKey: string, to: string, lead: Lead) {
  await post(
    "https://api.resend.com/emails",
    {
      from: process.env.ENQUIRY_FROM_EMAIL || "Akithya Website <onboarding@resend.dev>",
      to: to.split(",").map((v) => v.trim()),
      reply_to: lead.email,
      subject: `New enquiry: ${lead.course || "General"}`,
      text: [
        `Name: ${lead.name}`,
        `Email: ${lead.email}`,
        `Phone: ${lead.phone || "-"}`,
        `Interest: ${lead.course || "General"}`,
        `Consent given: ${lead.consentAt}`,
        "",
        lead.message,
      ].join("\n"),
    },
    { Authorization: `Bearer ${apiKey}` },
  );
}

export async function deliver(lead: Lead): Promise<boolean> {
  const { ENQUIRY_WEBHOOK_URL, RESEND_API_KEY, ENQUIRY_TO_EMAIL } = process.env;
  const jobs: Promise<void>[] = [];
  if (ENQUIRY_WEBHOOK_URL) jobs.push(sendWebhook(ENQUIRY_WEBHOOK_URL, lead));
  if (RESEND_API_KEY && ENQUIRY_TO_EMAIL) jobs.push(sendEmail(RESEND_API_KEY, ENQUIRY_TO_EMAIL, lead));

  if (!jobs.length) {
    if (process.env.NODE_ENV === "production" && process.env.ENQUIRY_SAVE_LOCAL !== "true") {
      console.error("Enquiry not delivered: no delivery channel is configured");
      return false;
    }
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "enquiries.jsonl"), JSON.stringify(lead) + "\n");
    return true;
  }

  const results = await Promise.allSettled(jobs);
  for (const result of results) {
    if (result.status === "rejected") console.error("Enquiry delivery failed:", String(result.reason));
  }
  return results.some((r) => r.status === "fulfilled");
}
