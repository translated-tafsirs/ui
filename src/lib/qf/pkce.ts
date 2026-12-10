import "server-only";
import { createHash, randomBytes } from "node:crypto";
const b64url = (b: Buffer) => b.toString("base64url");
export const randomToken = (bytes = 32) => b64url(randomBytes(bytes));
export const challengeFor = (verifier: string) => b64url(createHash("sha256").update(verifier).digest());
