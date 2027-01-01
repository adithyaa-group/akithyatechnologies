import type { Enquiry } from "./enquiry-schema";

const ENDPOINT = "https://api.web3forms.com/submit";
// Web3Forms access keys are public by design. Replace this key to change which inbox receives enquiries.
const ACCESS_KEY = "f415c49e-b7f4-49e3-afda-da1d3469af25";

type Context = { referenceId: string; sourcePage: string; botcheck: boolean; formName?: string; kind?: "Service" | "Education" | "Projects"; item?: string };

async function post(enquiry: Enquiry, context: Context) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject: context.formName
        ? `New ${(context.kind ?? "Service").toLowerCase()} enquiry [${context.referenceId}]: ${enquiry.interest || enquiry.type}`
        : `New enquiry [${context.referenceId}]: ${enquiry.type}${enquiry.interest ? ` - ${enquiry.interest}` : ""}`,
      form_name: context.formName ?? "General enquiry form",
      section: context.kind === "Education" ? "Education and Career Development" : context.kind === "Service" ? "Technology Services" : context.kind === "Projects" ? "Projects" : "General",
      service: enquiry.interest || "Not specified",
      selected_item: context.item || "Not specified",
      from_name: "Akithya Technologies Website",
      reference_id: context.referenceId,
      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone,
      enquiry_type: enquiry.type,
      interested_in: enquiry.interest || "Not specified",
      organization: enquiry.organization || "Not given",
      enquiry_subject: enquiry.subject || "Not given",
      message: enquiry.message,
      source_page: context.sourcePage,
      consent: `Agreed to be contacted on ${new Date().toISOString()}`,
      botcheck: context.botcheck,
    }),
    signal: AbortSignal.timeout(15_000),
  });
  const result = await response.json().catch(() => null);
  return { ok: response.ok && result?.success === true, status: response.status };
}

export async function sendEnquiry(enquiry: Enquiry, context: Context) {
  const first = await post(enquiry, context).catch(() => ({ ok: false, status: 0 }));
  if (first.ok || first.status === 429 || (first.status >= 400 && first.status < 500)) return first;
  await new Promise((resolve) => setTimeout(resolve, 800));
  return post(enquiry, context);
}
