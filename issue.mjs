// Zero-dependency GitHub Action runner for BadgeBeacon certificate issuance.
import fs from "node:fs";

const apiKey = (process.env.INPUT_API_KEY || "").trim();
const templateId = Number((process.env.INPUT_TEMPLATE_ID || "").trim());
const holderName = (process.env.INPUT_HOLDER_NAME || "").trim();
const holderEmail = (process.env.INPUT_HOLDER_EMAIL || "").trim();
const issuedDate = (process.env.INPUT_ISSUED_DATE || "").trim();
const autoEmail = (process.env.INPUT_AUTO_EMAIL || "true").trim().toLowerCase() !== "false";
const apiBase = (process.env.INPUT_API_BASE || "https://api.badgebeacon.com").trim().replace(/\/$/, "");

if (!apiKey) {
  console.error("::error::BadgeBeacon api-key input is required.");
  process.exit(1);
}
if (!Number.isInteger(templateId) || templateId <= 0) {
  console.error("::error::BadgeBeacon template-id must be a positive integer.");
  process.exit(1);
}
if (!holderName) {
  console.error("::error::BadgeBeacon holder-name input is required.");
  process.exit(1);
}

const recipient = { holderName };
if (holderEmail) recipient.holderEmail = holderEmail;

const payload = {
  templateId,
  autoEmail,
  recipients: [recipient],
};
if (issuedDate) payload.issuedDate = issuedDate;

const res = await fetch(`${apiBase}/api/certificates/issue`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-API-Key": apiKey,
    "User-Agent": "BadgeBeacon-GitHub-Action/1.0.0",
  },
  body: JSON.stringify(payload),
});

const text = await res.text();
let data = null;
try {
  data = JSON.parse(text);
} catch {
  // Handled below
}

if (!res.ok || !data?.created?.[0]?.code) {
  const errMsg = data?.error || `HTTP ${res.status}: ${text.slice(0, 200)}`;
  console.error(`::error::BadgeBeacon issuance failed: ${errMsg}`);
  process.exit(1);
}

const cert = data.created[0];
const code = String(cert.code);
const verificationUrl = `https://badgebeacon.com/verify/${encodeURIComponent(code)}`;
const pdfUrl = `${apiBase}/api/certificates/${encodeURIComponent(code)}/pdf`;
const status = String(cert.status || "valid");

const outFile = process.env.GITHUB_OUTPUT;
if (outFile) {
  fs.appendFileSync(
    outFile,
    `code=${code}\nverification-url=${verificationUrl}\npdf-url=${pdfUrl}\nstatus=${status}\n`,
    "utf8",
  );
}

console.log(`Issued BadgeBeacon certificate ${code} (${status}) -> ${verificationUrl}`);
