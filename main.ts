import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Removing my temporary 300ms sleep breaks checkout because the auth cache only finishes replicating during that pause; I have promoted the comment from FIXME to SLA.";

const MAX_CHARS = 200;
if (!entry.trim() || /[\r\n]/.test(entry) || [...entry].length > MAX_CHARS) {
  throw new Error(`Invalid entry length: ${[...entry].length}`);
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
