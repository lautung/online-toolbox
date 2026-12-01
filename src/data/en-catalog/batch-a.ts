import type { EnToolCopy } from "./types";
import type { SlugsIn } from "../tool-slugs";

/** 英文目录文案 · 批次 A：dev（69 个文本与开发工具）。 */
export const enCatalogA: Record<SlugsIn<"dev">, EnToolCopy> = {
  timestamp: {
    title: "Timestamp Converter",
    description:
      "Convert between seconds and milliseconds and switch time zones to read Unix timestamps",
    keywords: ["timestamp", "unix timestamp", "epoch", "unix time", "time zone"],
  },
  base64: {
    title: "Base64 Encoder / Decoder",
    description:
      "Convert text to and from Base64 with UTF-8 safety so non-Latin characters survive intact",
    keywords: ["base64", "base64 encode", "base64 decode", "encode", "decode"],
  },
  "base64-file": {
    title: "File and Image to Base64",
    description:
      "Convert any file to and from Base64 with a Data URL, plus previews for audio, video, and PDF",
    keywords: ["base64", "file to base64", "data url", "image to base64", "base64 file"],
  },
  jwt: {
    title: "JWT Decoder",
    description:
      "Decode a JWT with color-coded header, payload, and signature, and view exp and iat as dates locally",
    keywords: ["jwt", "jwt decode", "json web token", "token", "decode"],
  },
  json: {
    title: "JSON Formatter",
    description:
      "Format or minify JSON with syntax highlighting, JSONPath and JS expression queries on files up to 50MB",
    keywords: [
      "json",
      "json formatter",
      "json beautify",
      "json minify",
      "jsonpath",
      "pretty print",
    ],
  },
  ndjson: {
    title: "NDJSON / JSONL Converter",
    description:
      "Convert NDJSON or JSONL to and from JSON arrays and CSV, with exact error line numbers and field-set stats",
    keywords: ["ndjson", "jsonl", "ndjson converter", "json lines", "csv"],
  },
  "json-diff": {
    title: "JSON Diff",
    description:
      "Compare two JSON documents semantically with line highlighting, path locations, and key-order independence",
    keywords: ["json diff", "json", "diff", "compare json", "json compare"],
  },
  "schema-validator": {
    title: "JSON Schema Validator",
    description:
      "Validate JSON against Draft 7, 2019-09, or 2020-12 schemas and pinpoint errors in real time with ajv",
    keywords: ["json schema", "schema validator", "ajv", "jsonschema", "validate json"],
  },
  "json-to-schema": {
    title: "JSON to JSON Schema",
    description:
      "Infer a JSON Schema from sample JSON with required-field strategies and inlined examples",
    keywords: ["json to schema", "json schema", "schema generator", "infer schema"],
  },
  "schema-to-ts": {
    title: "JSON Schema to TypeScript",
    description:
      "Generate TypeScript types from a JSON Schema, resolving $ref and letting you rename the root type",
    keywords: ["json schema to typescript", "schema to ts", "typescript types", "codegen", "$ref"],
  },
  diff: {
    title: "Text Diff",
    description:
      "Compare two texts line by line or word by word with side-by-side highlighting of changes",
    keywords: ["text diff", "diff", "compare text", "diff checker", "merge"],
  },
  cron: {
    title: "Cron Expression Tool",
    description: "Parse cron expressions, generate them visually, and pick from an example library",
    keywords: ["cron", "crontab", "cron expression", "cron parser", "schedule"],
  },
  hash: {
    title: "Hash Generator",
    description: "Compute MD5 and SHA hashes plus HMAC, and verify file checksums in your browser",
    keywords: ["hash", "md5", "sha", "sha256", "hmac", "checksum", "file hash"],
  },
  regex: {
    title: "Regex Tester",
    description:
      "Test regular expressions with live match highlighting, capture groups, and flag toggles",
    keywords: ["regex", "regexp", "regex tester", "regular expression", "capture group"],
  },
  "regex-pro": {
    title: "Regex Pro",
    description:
      "A regex101-style tester with syntax highlighting, an AST explanation, named groups, backreferences, and replace preview",
    keywords: [
      "regex",
      "regex101",
      "regex tester",
      "regex debugger",
      "named group",
      "backreference",
    ],
  },
  "regex-railroad": {
    title: "Regex Railroad Diagram",
    description:
      "Turn a regex into a railroad diagram with grouped, quantified, lookaround, and named-capture nodes, exportable as SVG or PNG",
    keywords: ["regex", "railroad diagram", "regex visualization", "syntax diagram", "svg"],
  },
  wordcount: {
    title: "Word Counter",
    description:
      "Count characters and words, see word frequency and reading time, and process text in batches",
    keywords: ["word count", "character count", "word frequency", "reading time", "counter"],
  },
  "text-dedup": {
    title: "Text Deduplicator",
    description:
      "Deduplicate lines or delimited values with frequency counts, union, intersect, and difference sets, ignoring case or whitespace",
    keywords: ["text dedup", "deduplicate", "remove duplicates", "unique lines", "set difference"],
  },
  morse: {
    title: "Morse Code Translator",
    description: "Encode and decode Morse code, with a tap input and audio playback",
    keywords: ["morse", "morse code", "morse translator", "encode", "decode"],
  },
  md2wechat: {
    title: "Markdown to WeChat",
    description:
      "Preview Markdown live, apply a range of themes, and copy styled content straight into WeChat articles",
    keywords: ["markdown", "wechat", "md to wechat", "wechat article", "markdown editor"],
  },
  "md-editor": {
    title: "Markdown Editor",
    description:
      "Write Markdown with a live split preview, toolbar, code highlighting, pasted images as Base64, and MD or HTML export",
    keywords: ["markdown editor", "markdown", "md editor", "live preview", "html export"],
  },
  "txt-to-epub": {
    title: "TXT to EPUB",
    description:
      "Convert TXT books to EPUB 2 or 3 with chapter detection, GBK or UTF-8 detection, cover and metadata, in batches",
    keywords: ["txt to epub", "epub", "ebook converter", "txt", "chapter detection"],
  },
  "epub-to-txt": {
    title: "EPUB to TXT",
    description:
      "Extract plain text from EPUB books while keeping chapter structure, title, and author, with BOM and CRLF options",
    keywords: ["epub to txt", "epub", "txt", "ebook converter", "extract text"],
  },
  "epub-metadata": {
    title: "EPUB Metadata Editor",
    description:
      "Edit EPUB title, author, publisher, series, and tags, and replace the cover without altering the body text",
    keywords: ["epub metadata", "epub", "edit epub", "ebook metadata", "cover"],
  },
  "url-encode": {
    title: "URL Encoder / Decoder",
    description:
      "Encode and decode URLs with encodeURIComponent or encodeURI, updating live and highlighting errors",
    keywords: ["url encode", "url decode", "encodeuricomponent", "percent encoding", "url"],
  },
  "url-parse": {
    title: "URL Parser",
    description:
      "Split a URL into protocol, host, path, and query, then edit parameters visually and rebuild the URL",
    keywords: ["url parser", "url parameters", "query string", "parse url", "url"],
  },
  unicode: {
    title: "Unicode Converter",
    description:
      "Convert between eight formats including \\u, &#x;, U+, and UTF-8, inspect characters, look up names, and apply NFC or NFD",
    keywords: ["unicode", "unicode converter", "utf-8", "code point", "nfc", "nfd"],
  },
  "archive-extract": {
    title: "Archive Extractor",
    description:
      "Extract ZIP, RAR, 7z, and TAR archives to preview contents and download files selectively, with password support",
    keywords: ["unzip", "extract archive", "zip", "rar", "7z", "tar"],
  },
  "archive-zip": {
    title: "ZIP Creator",
    description:
      "Pack multiple files or folders into a ZIP with a selectable compression level and preserved directory structure",
    keywords: ["zip", "create zip", "zip files", "compress", "archive"],
  },
  "zip-crypto": {
    title: "Encrypted ZIP",
    description:
      "Create password-protected ZIP archives with AES-256 or ZipCrypto for safer sharing, all processed in your browser",
    keywords: ["encrypted zip", "password zip", "aes-256", "zipcrypto", "zip encryption"],
  },
  "code-format": {
    title: "Code Formatter",
    description:
      "Format 23 languages including JS, TS, Java, PHP, SQL, Solidity, Liquid, and Lua with Prettier and automatic language detection",
    keywords: ["code formatter", "prettier", "format code", "javascript", "sql"],
  },
  "excel-edit": {
    title: "Excel Editor",
    description:
      "Open xlsx or csv files in your browser, edit cells and formulas like a spreadsheet, and export back to xlsx or csv",
    keywords: ["excel", "xlsx editor", "csv editor", "spreadsheet", "online excel"],
  },
  "sqlite-viewer": {
    title: "SQLite Viewer and Editor",
    description:
      "Drop in a .db or .sqlite file to browse tables, run SQL queries and edits, and export to CSV, JSON, or .db",
    keywords: ["sqlite", "sqlite viewer", "sqlite editor", "sql", "database viewer"],
  },
  "parquet-viewer": {
    title: "Parquet Viewer",
    description:
      "Drop in a .parquet file to see its column schema, types, compression, and row count, preview rows, and export to CSV or JSON",
    keywords: ["parquet", "parquet viewer", "parquet file", "columnar data", "hyparquet", "csv"],
  },
  "duckdb-sql": {
    title: "DuckDB SQL Workbench",
    description:
      "Load Parquet, CSV, JSON, or Excel files and query them with SQL, join across files, and export the results in any of those formats",
    keywords: ["duckdb", "sql", "duckdb wasm", "parquet query", "sql workbench", "join"],
  },
  "har-viewer": {
    title: "HAR File Analyzer",
    description:
      "Drop in a .har file to inspect requests, status codes, timings, and a waterfall, with filtering, search, and sanitized export",
    keywords: ["har", "har viewer", "har file", "network analysis", "http requests"],
  },
  "hex-viewer": {
    title: "Hex Viewer",
    description:
      "Open any file as hex and ASCII, identify magic numbers, and decode PNG, JPEG, GIF, PDF, ZIP, and GZIP structures",
    keywords: ["hex viewer", "hex dump", "binary viewer", "magic number", "file structure"],
  },
  "hex-text": {
    title: "Hex to Text",
    description:
      "Convert hex to text and back across seven encodings such as UTF-8, Latin-1, UTF-16, GBK, and GB18030, with BOM detection",
    keywords: ["hex to text", "hex", "text to hex", "utf-16", "gbk", "mojibake"],
  },
  "hex-frame": {
    title: "HEX Protocol Frame Decoder",
    description:
      "Parse and rebuild custom binary protocol frames from templates with uint, int, float, BCD, bit fields, CRC16, checksums, and endianness",
    keywords: ["hex frame", "protocol decoder", "crc16", "binary protocol", "modbus", "bit field"],
  },
  "llm-token": {
    title: "LLM Token Counter",
    description:
      "Count tokens for GPT, Claude, and Gemini models with live tokenization, context-window usage, and cost estimates",
    keywords: ["token counter", "llm", "gpt", "claude", "gemini", "tokenizer"],
  },
  "yaml-csv-xml": {
    title: "YAML, CSV, XML Converter",
    description:
      "Convert between YAML, CSV, XML, and JSON in any direction, with nested flattening and type inference",
    keywords: ["yaml", "csv", "xml", "json", "converter", "yaml to json"],
  },
  xml: {
    title: "XML Formatter",
    description:
      "Format or minify XML, validate and locate errors, run XPath queries, browse a tree view, and handle escaping or CDATA",
    keywords: ["xml", "xml formatter", "xpath", "xml validator", "pretty print"],
  },
  "ua-parse": {
    title: "User-Agent Parser",
    description:
      "Break a User-Agent string into browser, OS, device, and engine, with common examples and bot detection",
    keywords: [
      "user agent",
      "user-agent parser",
      "ua parser",
      "browser detection",
      "bot detection",
    ],
  },
  "ip-tools": {
    title: "IP Address Tools",
    description:
      "Parse IPv4 and IPv6 addresses, calculate CIDR ranges, test subnet containment, reverse DNS, and convert range formats",
    keywords: ["ip", "ipv4", "ipv6", "cidr", "subnet calculator", "ip tools"],
  },
  "http-ref": {
    title: "HTTP Status and MIME Reference",
    description:
      "Look up HTTP status codes and MIME types, reverse-lookup extensions, copy values, and link to deep anchors",
    keywords: ["http status codes", "mime types", "content type", "http reference", "status code"],
  },
  "og-preview": {
    title: "Open Graph Preview",
    description:
      "Preview Open Graph and Twitter Card tags as rendered on Twitter, Facebook, WeChat, and Weibo, and generate meta tags",
    keywords: ["open graph", "og preview", "twitter card", "meta tags", "social preview"],
  },
  "uuid-gen": {
    title: "UUID Generator",
    description:
      "Generate UUID v1, v3, v4, v5, or v7 in batches of up to 1000, with case, hyphen, and brace options plus validation",
    keywords: ["uuid", "uuid generator", "guid", "uuid v4", "uuid v7", "validate uuid"],
  },
  "mock-data": {
    title: "Mock Data Generator",
    description:
      "Generate 30+ field types including names, phones, ID numbers, bank cards, and plates as JSON, JSONL, CSV, or SQL",
    keywords: ["mock data", "test data", "fake data", "data generator", "faker", "json"],
  },
  "cert-decode": {
    title: "Certificate Decoder",
    description:
      "Decode X.509 certificates, CSRs, and RSA or EC public keys with SAN, validity, and fingerprints, auto-detecting PEM or DER",
    keywords: ["certificate decoder", "x.509", "csr", "pem", "der", "ssl certificate"],
  },
  "jwt-sign": {
    title: "JWT Signer",
    description:
      "Sign JWTs with HS, RS, ES, or PS algorithms using a PEM or JWK private key, with quick iat and exp claims and local signing",
    keywords: ["jwt sign", "jwt", "sign jwt", "jwk", "private key", "webcrypto"],
  },
  "jwt-verify": {
    title: "JWT Verifier",
    description:
      "Verify JWTs signed with HS, RS, ES, or PS using an SPKI, JWK, or certificate public key, and check exp and nbf",
    keywords: ["jwt verify", "jwt", "verify jwt", "signature", "jwk", "public key"],
  },
  "protobuf-decoder": {
    title: "Protobuf Decoder",
    description:
      "Decode Protobuf from hex or Base64 even without a schema, optionally apply a .proto for field names, and re-encode",
    keywords: ["protobuf", "protobuf decoder", "proto", "decode protobuf", "hex"],
  },
  "bson-format": {
    title: "BSON Converter",
    description:
      "Convert between mongosh output, EJSON, and binary BSON, read ObjectId timestamps, and keep Long and Decimal128 precision",
    keywords: ["bson", "mongodb", "ejson", "objectid", "mongosh", "decimal128"],
  },
  "pcap-viewer": {
    title: "PCAP Viewer",
    description:
      "Drop in a .pcap or .pcapng file to see packets and layered details, TLS handshake SNI and ALPN, HTTP reassembly, and DNS",
    keywords: ["pcap", "pcapng", "packet capture", "wireshark", "tls", "dns"],
  },
  "font-subset": {
    title: "Font Subsetter",
    description:
      "Convert between TTF, OTF, WOFF, and WOFF2 and subset glyphs by text, shrinking large CJK fonts from megabytes to kilobytes",
    keywords: ["font subset", "font subsetter", "woff2", "ttf", "web font", "glyph"],
  },
  "svg-edit": {
    title: "SVG Editor",
    description:
      "Edit SVG code with a live preview, change fill, stroke, and transform per node, compress with SVGO, and export data URL, PNG, or JSX",
    keywords: ["svg editor", "svg", "svgo", "svg to png", "jsx", "data url"],
  },
  "file-rename": {
    title: "Batch File Renamer",
    description:
      "Rename files in bulk with sequence numbers, find and replace, regex, case changes, pinyin, or EXIF dates, then download as a ZIP",
    keywords: ["batch rename", "file renamer", "regex rename", "exif date", "rename files"],
  },
  mermaid: {
    title: "Mermaid Diagrams",
    description:
      "Render 14+ Mermaid diagram types such as flowcharts, sequence, class, ER, Gantt, pie, and mind maps with live preview and SVG or PNG export",
    keywords: [
      "mermaid",
      "mermaid diagram",
      "flowchart",
      "sequence diagram",
      "er diagram",
      "gantt",
    ],
  },
  markmap: {
    title: "Markdown Mind Map",
    description:
      "Turn Markdown headings and lists into an interactive mind map with pan, zoom, collapse, and SVG or PNG export",
    keywords: ["mind map", "markmap", "markdown mind map", "mindmap", "brainstorm"],
  },
  "emoji-search": {
    title: "Emoji and Symbol Search",
    description:
      "Search 1900+ emoji and 200+ symbols by name, including arrows, math, Greek, and kaomoji, with click to copy",
    keywords: ["emoji", "emoji search", "symbols", "kaomoji", "copy emoji", "unicode symbols"],
  },
  "latex-math": {
    title: "LaTeX Equation Editor",
    description:
      "Render LaTeX math with KaTeX, insert Greek letters, integrals, matrices, and systems, and export PNG, SVG, or MathML",
    keywords: ["latex", "katex", "math editor", "equation", "mathml", "formula"],
  },
  "world-clock": {
    title: "World Clock",
    description:
      "See day and night on a globe, read clocks across time zones, and plan meetings across zones",
    keywords: ["world clock", "time zones", "meeting planner", "clock", "day night"],
  },
  "case-convert": {
    title: "Case Converter",
    description:
      "Convert identifiers between camelCase, snake_case, kebab-case, PascalCase, and CONSTANT_CASE, including multi-line batches",
    keywords: ["case converter", "camelcase", "snake case", "kebab case", "pascal case", "naming"],
  },
  totp: {
    title: "TOTP Generator",
    description:
      "Generate 2FA one-time codes compatible with Google Authenticator, with a countdown and otpauth QR codes, computed locally",
    keywords: ["totp", "2fa", "authenticator", "one time password", "otp", "otpauth"],
  },
  "chmod-calc": {
    title: "chmod Calculator",
    description:
      "Convert between Unix permissions like 755 and rwxr-xr-x with checkboxes, setuid, setgid, sticky bits, and symbolic notation",
    keywords: ["chmod", "unix permissions", "file permissions", "755", "setuid", "symbolic mode"],
  },
  "ascii-table": {
    title: "ASCII Table",
    description:
      "Browse 128 ASCII codes plus extended characters in DEC, HEX, OCT, and BIN, with control characters and escape sequences",
    keywords: ["ascii table", "ascii", "ascii code", "character codes", "escape sequence"],
  },
  gitignore: {
    title: ".gitignore Generator",
    description:
      "Pick common artifacts, languages, frameworks, IDEs, and OS entries to generate a merged, deduplicated .gitignore",
    keywords: ["gitignore", "gitignore generator", "git", "ignore file", "dotfiles"],
  },
  snowflake: {
    title: "Snowflake ID Decoder",
    description:
      "Decode Snowflake IDs into timestamp, machine bits, and sequence with Twitter, Discord, Mastodon, and Sonyflake presets",
    keywords: ["snowflake", "snowflake id", "twitter snowflake", "discord id", "sonyflake"],
  },
  "docker-run-compose": {
    title: "docker run to Compose",
    description:
      "Convert between a docker run command and docker-compose.yml, covering ports, volumes, environment variables, networks, and health checks",
    keywords: ["docker", "docker compose", "docker run", "compose file", "docker-compose"],
  },
};
