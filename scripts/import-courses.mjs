import { readFileSync, writeFileSync } from "node:fs";

const DOMAINS = ["Web Development", "MERN Stack", "Programming", "Java Development", "Java Full Stack", "Python Development", "Python Full Stack", "Database", "Systems", "DevOps", "Cloud and DevOps", "Data Analytics", "Artificial Intelligence & Machine Learning", "AI & ML", "Artificial Intelligence", "Machine Learning", "Freelancing & Digital Skills"];
const STATUSES = ["Fixed", "Optional", "Program Offering"];
const LISTS = ["outcomes", "curriculum", "tools"];

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  if (cell !== "" || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

const slugify = (value) => value.toLowerCase().replace(/\+/g, " plus ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const file = process.argv[2];
if (!file) {
  console.error("Usage: npm run import:courses -- path/to/courses.csv");
  process.exit(1);
}

const [header, ...rows] = parseCsv(readFileSync(file, "utf8").replace(/^﻿/, ""));
const target = new URL("../data/courses.json", import.meta.url);
const existing = JSON.parse(readFileSync(target, "utf8"));
const errors = [];
const imported = [];

rows.forEach((cells, index) => {
  const line = index + 2;
  const raw = Object.fromEntries(header.map((key, i) => [key.trim(), (cells[i] ?? "").trim()]));
  const code = raw.code.toUpperCase();
  const durationDays = Number(raw.durationDays);
  const type = raw.type.toLowerCase().includes("short") ? "short" : "flagship";
  if (!/^[A-Z]{3}$/.test(code)) errors.push(`Line ${line}: code must be 3 letters`);
  if (!raw.title) errors.push(`Line ${line}: title is missing`);
  if (![30, 45, 365].includes(durationDays)) errors.push(`Line ${line}: durationDays must be 30, 45 or 365`);
  if (!DOMAINS.includes(raw.domain)) errors.push(`Line ${line}: unknown domain "${raw.domain}"`);
  if (!STATUSES.includes(raw.status)) errors.push(`Line ${line}: status must be one of ${STATUSES.join(", ")}`);

  const previous = existing.find((c) => c.code === code || c.title.toLowerCase() === raw.title.toLowerCase());
  const course = {
    ...previous,
    slug: raw.slug || previous?.slug || slugify(raw.title),
    code,
    title: raw.title,
    type,
    durationDays,
    domain: raw.domain,
    status: raw.status,
    published: !["false", "no", "0"].includes((raw.published || "").toLowerCase()),
  };
  for (const key of ["specialization", "description", "audience", "prerequisites", "deliveryMode"]) {
    if (raw[key]) course[key] = raw[key];
  }
  for (const key of LISTS) {
    if (raw[key]) course[key] = raw[key].split("|").map((v) => v.trim()).filter(Boolean);
  }
  imported.push(course);
});

for (const key of ["code", "slug"]) {
  const seen = new Set();
  for (const course of imported) {
    if (seen.has(course[key])) errors.push(`Duplicate ${key}: ${course[key]}`);
    seen.add(course[key]);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

writeFileSync(target, JSON.stringify(imported, null, 2) + "\n");
const flagship = imported.filter((c) => c.type === "flagship").length;
console.log(`Imported ${imported.length} courses (${flagship} flagship, ${imported.length - flagship} short). The catalogue lists 57 (8 flagship, 49 short).`);
