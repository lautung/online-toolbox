# English catalog copy style guide (spec #93 / ticket #95)

Applies to: `src/data/en-catalog/*.ts` and `src/data/categories.en.ts` (see
`docs/adr/0007-bilingual-routing-and-catalog.md`). The hard rules below are enforced by
`src/data/en-catalog/en-catalog.test.ts` and `glossary-gate.test.ts`, so `npm run check`
fails on a violation rather than leaving it to review.

## Shape

Each tool entry:

```ts
"<slug>": {
  title: "…",          // ≤ 50 chars, title case
  description: "…",    // ≤ 160 chars, one sentence, no trailing period
  keywords: ["…"],      // 1–8 items, English only, lowercase except acronyms
},
```

Each category entry:

```ts
"<id>": { label: "…", description: "…" },
```

## Hard rules (enforced by tests)

1. **No CJK characters anywhere.** `\u4e00-\u9fff` plus CJK punctuation is a hard failure.
2. `title` ≤ 50 chars, `description` ≤ 160 chars, each keyword ≤ 30 chars.
3. Every value non-empty; `keywords` length 1–8.
4. Slugs are keys, never translated. Do not invent, drop, or rename a slug.
5. Do not use the Chinese glossary's `_Avoid_` equivalents in English either:
   - "language version", "site copy", "locale switch" → use **interface language**
   - "primary language", "source language", "default site" → use **default language**
   - "duplicated catalog", "tool variant" → use **bilingual catalog**
   - "offline tool" → use **browser-local** / "runs in your browser"
   - "cloud tool" → never claim server processing
   - "common tools" / "popular tools" confusion → favorites vs popular
6. Never claim a tool does more than it does. Catalog entries describe what the page offers; `coverage` is rendered separately.

## Voice

- Describe the user outcome first, then the notable inputs/outputs.
- Chinese copy uses `·` separators and dense feature lists; English should read as a short sentence, not a feature dump. Aim for 2–4 concrete capabilities.
- Keep technical identifiers exactly as-is: `HTTP`, `CORS`, `CSP`, `HSTS`, `Base64`, `UUID`, `AWG`, `SELV`, `TTL`, `CRLF`, `JSON`, `YAML`, `SQL`, `DNSSEC`, `NTP`, `DoH`, `DoT`, `IPv4`, `IPv6`, `Q`, `BMI`, `BMR`, `IBAN`, `ISBN`.
- Units stay conventional: `mm²`, `kW`, `kVA`, `lux`, `dB`, `°C`, `px`, `em`, `rem`.
- Use "browser-local" or "runs in your browser" for local processing, never "offline".
- No emoji, no exclamation marks, no marketing adjectives ("powerful", "ultimate", "amazing").
- Use sentence case for descriptions; title case for titles.

## Examples

Chinese: `图片压缩` / `在浏览器本地压缩 JPG/PNG/WebP 图片，支持批量与质量预览`
English: `title: "Image Compressor"`, `description: "Compress JPG, PNG, and WebP images in your browser, with batch mode and a live quality preview"`

Chinese: `标准电阻色环` / `四环/五环色环与电阻值互转，含误差与温度系数`
English: `title: "Resistor Color Code"`, `description: "Convert between 4- or 5-band color codes and resistance values, including tolerance and temperature coefficient"`

Chinese: `中文数字转换` / `阿拉伯数字与中文大写金额、繁体数字互转`
English: `title: "Chinese Numeral Converter"`, `description: "Convert between Arabic numerals and Chinese uppercase financial amounts or traditional numerals"`

## Keywords

English keywords are search recall terms for the English site. Include the obvious English name, synonyms users might type, and acronyms. Never include Chinese words or pinyin — the Chinese site keeps its own keywords.
