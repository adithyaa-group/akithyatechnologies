const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function newReferenceId(): string {
  const now = new Date();
  const bytes = crypto.getRandomValues(new Uint8Array(5));
  const code = Array.from(bytes, (b) => CHARS[b % CHARS.length]).join("");
  return `AKT-${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, "0")}-${code}`;
}
