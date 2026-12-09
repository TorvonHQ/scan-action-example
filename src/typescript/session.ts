import { createHash, generateKeyPairSync } from "node:crypto";

// Demo code for the scanner. Do not copy it into a real project.
export function newSessionKeys() {
  return generateKeyPairSync("rsa", { modulusLength: 2048 });
}

export function fingerprint(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}
