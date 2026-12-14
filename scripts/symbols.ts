/// <reference types="fontverter" />

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

import subsetFont from "subset-font";

const require = createRequire(import.meta.url);
const { convert }: typeof fontverter = require("fontverter");

// OFL reserves the name "Pretendard", so the subset is renamed "Symbols" (notices kept as-is).
const FAMILY = "Symbols";
const SOURCE = path.join(
  path.dirname(require.resolve("pretendard/package.json")),
  "dist/web/variable/woff2/PretendardVariable.woff2",
);

const RANGES: [number, number][] = [
  [0x21, 0x40], // ! " # $ % & ' ( ) * + , - . / 0-9 : ; < = > ? @
  [0x5b, 0x60], // [ \ ] ^ _ `
  [0x7b, 0x7e], // { | } ~
  [0xa1, 0xbf], // ¡ ¢ £ … © « ® ° ± · » ¿
  [0xd7, 0xd7], // ×
  [0xf7, 0xf7], // ÷
  [0x2010, 0x205e], // dashes, quotes ‘ ’ “ ”, bullets, …, ′ ″
  [0x20a0, 0x20cf], // currency symbols
  [0x2100, 0x214f], // letterlike symbols (™, №)
  [0x2190, 0x21ff], // arrows ← ↑ → ↗
  [0x2200, 0x22ff], // math operators (−, ≈, ≠)
  [0x25a0, 0x25ff], // geometric shapes
  [0x2600, 0x26ff], // misc symbols (★)
];
const isSymbol = (ch: string) => {
  const point = ch.codePointAt(0)!;
  return /\p{Script=Hangul}/u.test(ch) || RANGES.some(([a, b]) => point >= a && point <= b);
};

const ALWAYS = "0123456789!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";
const ENTITIES: Record<string, string | undefined> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
};

function pageText(html: string) {
  return html
    .slice(html.indexOf("<body"))
    .replace(/<(style|script)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(
      /&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi,
      (m: string, hex?: string, dec?: string, name?: string) =>
        hex
          ? String.fromCodePoint(parseInt(hex, 16))
          : dec
            ? String.fromCodePoint(+dec)
            : ((name && ENTITIES[name]) ?? m),
    );
}

const hex = (n: number) => n.toString(16).toUpperCase();

function unicodeRange(points: number[]) {
  const ranges: [number, number][] = [];
  for (const p of points) {
    const last = ranges.at(-1);
    if (last && p === last[1] + 1) last[1] = p;
    else ranges.push([p, p]);
  }
  return ranges.map(([a, b]) => (a === b ? `U+${hex(a)}` : `U+${hex(a)}-${hex(b)}`)).join(", ");
}

const KEEP = new Set([0, 7, 13, 14]);

const checksum = (buf: Buffer) => {
  let sum = 0;
  for (let i = 0; i < buf.length; i += 4) {
    sum = (sum + ((buf[i] << 24) | (buf[i + 1] << 16) | (buf[i + 2] << 8) | buf[i + 3])) >>> 0;
  }
  return sum;
};
const pad4 = (buf: Buffer) => Buffer.concat([buf, Buffer.alloc((4 - (buf.length % 4)) % 4)]);

function renameTable(table: Buffer) {
  if (table.readUInt16BE(0) !== 0)
    throw new Error("symbols: only a format 0 name table can be renamed");

  const count = table.readUInt16BE(2);
  const storage = table.readUInt16BE(4);
  const records: number[][] = [];
  const strings: Buffer[] = [];

  let offset = 0;
  for (let i = 0; i < count; i++) {
    const at = 6 + i * 12;
    const [platform, encoding, language, id, length, start] = [0, 2, 4, 6, 8, 10].map((o) =>
      table.readUInt16BE(at + o),
    );
    const utf16 = platform === 0 || platform === 3;
    let bytes = table.subarray(storage + start, storage + start + length);

    if (!KEEP.has(id)) {
      const text = (
        utf16 ? Buffer.from(bytes).swap16().toString("utf16le") : bytes.toString("latin1")
      ).replace(/Pretendard( ?Variable)?/g, FAMILY);
      if (text.includes("Pretendard")) throw new Error(`symbols: name ${id} still says Pretendard`);
      bytes = utf16 ? Buffer.from(text, "utf16le").swap16() : Buffer.from(text, "latin1");
    }

    records.push([platform, encoding, language, id, bytes.length, offset]);
    strings.push(bytes);
    offset += bytes.length;
  }

  const head = Buffer.alloc(6 + count * 12);

  head.writeUInt16BE(0, 0);
  head.writeUInt16BE(count, 2);
  head.writeUInt16BE(head.length, 4);

  records.forEach((r, i) => r.forEach((v, j) => head.writeUInt16BE(v, 6 + i * 12 + j * 2)));
  return Buffer.concat([head, ...strings]);
}

function rename(font: Buffer) {
  const numTables = font.readUInt16BE(4);
  const tables = new Map<string, Buffer>();
  const table = (tag: string) => {
    const data = tables.get(tag);
    if (!data) throw new Error(`symbols: the font has no ${tag} table`);
    return data;
  };

  for (let i = 0; i < numTables; i++) {
    const at = 12 + i * 16;
    const tag = font.toString("latin1", at, at + 4);
    const start = font.readUInt32BE(at + 8);
    tables.set(tag, Buffer.from(font.subarray(start, start + font.readUInt32BE(at + 12))));
  }

  tables.set("name", renameTable(table("name")));
  table("head").writeUInt32BE(0, 8);

  const tags = [...tables.keys()].sort();
  const directory = Buffer.alloc(12 + tags.length * 16);
  font.copy(directory, 0, 0, 12);

  const bodies: Buffer[] = [];
  let offset = directory.length;
  let headOffset = 0;
  tags.forEach((tag, i) => {
    const data = table(tag);
    const at = 12 + i * 16;
    directory.write(tag, at, "latin1");
    directory.writeUInt32BE(checksum(pad4(data)), at + 4);
    directory.writeUInt32BE(offset, at + 8);
    directory.writeUInt32BE(data.length, at + 12);
    if (tag === "head") headOffset = offset;
    bodies.push(pad4(data));
    offset += pad4(data).length;
  });

  const out = Buffer.concat([directory, ...bodies]);
  out.writeUInt32BE((0xb1b0afba - checksum(out)) >>> 0, headOffset + 8);

  return out;
}

export interface Symbols {
  file: string;
  bytes: Buffer;
  glyphs: number;
  css: string;
}

const cache = new Map<string, Promise<Symbols>>();

export function buildSymbols(htmls: Iterable<string>): Promise<Symbols> {
  const chars = new Set(ALWAYS);
  for (const html of htmls) for (const ch of pageText(html)) if (isSymbol(ch)) chars.add(ch);
  const points = [...chars].map((ch) => ch.codePointAt(0)!).sort((a, b) => a - b);
  const text = String.fromCodePoint(...points);
  let symbols = cache.get(text);
  if (!symbols) cache.set(text, (symbols = make(text, points)));
  return symbols;
}

async function make(text: string, points: number[]): Promise<Symbols> {
  const subset = await subsetFont(readFileSync(SOURCE), text, {
    targetFormat: "truetype",
    preserveNameIds: [7, 8, 9, 11, 12, 13, 14],
  });
  const bytes = await convert(rename(Buffer.from(subset)), "woff2");
  const file = `symbols-${createHash("sha256").update(bytes).digest("hex").slice(0, 8)}.woff2`;
  const css =
    `@font-face{font-family:"${FAMILY}";src:url("/assets/${file}") format("woff2");` +
    `font-weight:45 920;font-style:normal;font-display:swap;unicode-range:${unicodeRange(points)}}`;

  return { file, bytes: Buffer.from(bytes), glyphs: points.length, css };
}

export const withSymbols = (html: string, symbols: Symbols) =>
  html.replace(
    "</head>",
    `<link rel="preload" as="font" type="font/woff2" href="/assets/${symbols.file}" crossorigin="anonymous">` +
      `<style>${symbols.css}</style></head>`,
  );
