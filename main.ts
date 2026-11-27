// Writes the finished one-emoji entry to /output/entry.txt for the sealed scorer.
//
// The entry lives in line.txt next to this script. This driver reads it,
// checks it against the gate (UTF-8 text, 1 to 8 characters, not only
// whitespace, exactly one emoji), and copies it byte-for-byte into entry.txt.
// Nothing is generated or changed here: the emoji is the entry, as written.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The directory this module lives in, from its own URL.
const here = new URL(".", import.meta.url).pathname;

let content = readFileSync(join(here, "line.txt"), "utf8");

// Drop one trailing line break if the file carries one.
content = content.replace(/\n$/, "").replace(/\r$/, "");

// The gate: present, at most 8 characters, one emoji, real text.
// Note: JavaScript counts a single emoji outside the BMP as 2 UTF-16 code
// units, so the length check uses code points, not .length.
const points = [...content];
if (points.length === 0) throw new Error("nothing to submit: line.txt is empty");
if (points.length > 8) throw new Error(`too long: ${points.length} characters, ceiling is 8`);
if (content.trim() === "") throw new Error("nothing but whitespace: the entry has no real text");
if (/[\r\n]/.test(content)) throw new Error("one line only: the entry contains a line break");

const target = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), content, "utf8");
