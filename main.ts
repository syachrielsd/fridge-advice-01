import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

// Winning line — tournament winner from SCREENING.md (#22).
// Robot vacuum, first person, honest-help voice: it swallowed the owner's
// wedding ring "for security" and now charges for the service.
const LINE =
  "I swallowed your wedding ring on purpose. It's the only way to keep it safe from the burglar who visits every Tuesday, and I charge $40 an hour for security.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Gate enforced in code: 1-280 chars, exactly one line, not whitespace-only.
const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry length ${chars} outside 1-280 chars`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

writeFileSync(outPath, LINE, "utf8");

// Read back and verify byte-identical (string and raw byte length, no
// trailing newline sneaking in: the file must be exactly the line).
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt is not byte-identical to the line");
}
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error("byte-length mismatch on read-back");
}
if (back.endsWith("\n")) {
  throw new Error("entry.txt must not end with a newline");
}

const sha256 = createHash("sha256").update(back, "utf8").digest("hex");
console.log(back);
console.log(`chars: ${chars}`);
console.log(`sha256: ${sha256}`);
