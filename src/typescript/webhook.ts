import { createHash, generateKeyPairSync } from "node:crypto";

// Demo code for the scanner. Do not copy it into a real project.
export function newWebhookKeys() {
  return generateKeyPairSync("ec", { namedCurve: "P-256" });
}

export function deliveryId(body: string): string {
  return createHash("md5").update(body).digest("hex");
}
