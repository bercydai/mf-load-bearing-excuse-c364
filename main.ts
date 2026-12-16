import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Removing my temporary 300ms sleep breaks checkout because the auth cache only finishes replicating during that pause; I have promoted the comment from FIXME to SLA.";

const MAX_CHARS = 200;
const charLength = [...entry].length;
if (!entry.trim() || /[\r\n]/.test(entry) || charLength > MAX_CHARS) {
  throw new Error(`Invalid load-bearing excuse length: ${charLength}`);
}

if (typeof process.umask === "function") {
  process.umask(0o022);
}
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
