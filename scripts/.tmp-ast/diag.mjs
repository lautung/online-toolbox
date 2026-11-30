import ts from "typescript";
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
const kind = (f) => (f.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
const pairs = (src, k) => {
  const sf = ts.createSourceFile("x", src, ts.ScriptTarget.Latest, true, k);
  const out = [];
  const walk = (n, parent) => {
    if (n.kind === ts.SyntaxKind.ParenthesizedExpression) return void walk(n.expression, parent);
    let label = ts.SyntaxKind[n.kind];
    if (n.kind === ts.SyntaxKind.JsxText) {
      const t = n.text.replace(/\s+/g, " ").trim();
      if (!t) return;
      label += ":" + JSON.stringify(t);
    } else if (
      n.kind >= ts.SyntaxKind.FirstLiteralToken &&
      n.kind <= ts.SyntaxKind.LastLiteralToken
    ) {
      label += ":" + JSON.stringify(n.text);
    } else if (n.kind === ts.SyntaxKind.JsxExpression) {
      label += ":" + (n.expression ? "expr" : "empty");
    }
    out.push({ label, pos: n.getStart(sf) });
    ts.forEachChild(n, (c) => walk(c, n));
  };
  walk(sf, null);
  return out;
};
for (const f of process.argv.slice(2)) {
  const k = kind(f);
  const a = pairs(readFileSync(f, "utf8"), k);
  const b = pairs(
    execSync(`git show HEAD:${JSON.stringify(f)}`, { shell: "sh", maxBuffer: 1 << 28 }).toString(),
    k
  );
  const la = a.map((x) => x.label),
    lb = b.map((x) => x.label);
  const i = la.findIndex((v, idx) => v !== lb[idx]);
  if (i === -1) continue;
  console.log(`\n### ${f}  (after#${i} vs before#${i})`);
  console.log("  AFTER :", la.slice(Math.max(0, i - 2), i + 3).join(" > "));
  console.log("  BEFORE:", lb.slice(Math.max(0, i - 2), i + 3).join(" > "));
  console.log(
    "  after-src:",
    JSON.stringify(readFileSync(f, "utf8").slice(a[i].pos - 120, a[i].pos + 160))
  );
}
