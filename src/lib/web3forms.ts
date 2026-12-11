import type { Enquiry } from "./enquiry-schema";

const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = "f415c49e-b7f4-49e3-afda-da1d3469af25";

export async function sendEnquiry(enquiry: Enquiry, courseLabel: string, botcheck: boolean) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject: `New enquiry: ${courseLabel}`,
      from_name: "Akithya Technologies Website",
      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone || "Not given",
      course: courseLabel,
      message: enquiry.message,
      consent: `Agreed to be contacted on ${new Date().toISOString()}`,
      botcheck,
    }),
    signal: AbortSignal.timeout(15_000),
  });
  const result = await response.json().catch(() => null);
  return { ok: response.ok && result?.success === true, status: response.status };
}
