export const ENQUIRY_TYPES = [
  "Website Development",
  "Web Application Development",
  "Custom Software Solutions",
  "Technical Project Development",
  "Portfolio Development",
  "Technical Freelancing Solutions",
  "CRT and Placement Preparation",
  "Programming and Technical Training",
  "Mini Project Mentorship",
  "Major Project Mentorship",
  "Career Readiness",
  "Institutional Collaboration",
  "General Enquiry",
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export const SERVICE_TYPES: EnquiryType[] = ENQUIRY_TYPES.slice(0, 6);

export const isEnquiryType = (value: unknown): value is EnquiryType =>
  typeof value === "string" && (ENQUIRY_TYPES as readonly string[]).includes(value);

export const typeHasInterest = (type: string) => type !== "Institutional Collaboration" && type !== "General Enquiry";
