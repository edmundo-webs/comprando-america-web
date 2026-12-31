import { createHash } from "node:crypto";
import plan from "./editorial-plan.json";
import { pageCopy } from "../../shared/page-copy";

type Rule = {
  sha256: string;
  headline?: string;
  innerTitle?: "remove" | "subheading";
  removeOpeningH2?: boolean;
  plainText?: boolean;
  insertBefore?: Record<number, string>;
  renameH2?: Record<number, string>;
  additionalParagraph?: { before: number; text: string };
};

const rules = plan as Record<string, Rule>;
const escape = (text: string) => text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

// Edits are bound to the exact public revision that was reviewed. A later CMS
// edit must never receive headings at the old paragraph offsets.
export function editBody(path: string, original: string) {
  const rule = rules[path];
  if (!rule || !original || createHash("sha256").update(original).digest("hex") !== rule.sha256) return original;
  let html = original;
  if (rule.plainText) {
    html = original.split(/\r?\n/).map(line => line.trim()).filter(Boolean).map(line =>
      line.startsWith("### ") ? "<p><strong>"+escape(line.slice(4))+"</strong></p>" : "<p>"+escape(line)+"</p>"
    ).join("\n");
  }
  // A legacy article includes its own document head. It must not replace the page metadata.
  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  if (body) html = body[1].replace(/^[ \t]+(?=<)/gm, "").trim();
  if (rule.removeOpeningH2) html = html.replace(/<h2\b[^>]*>[\s\S]*?<\/h2>/i, "");
  if (rule.innerTitle) html = html.replace(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i,
    (_, text) => rule.innerTitle === "remove" ? "" : "<h2>"+text+"</h2>");
  let h = 0;
  html = html.replace(/<h2\b[^>]*>[\s\S]*?<\/h2>/gi, tag => {
    const title = rule.renameH2?.[h++];
    return title ? "<h2>"+escape(title)+"</h2>" : tag;
  });
  let p = 0;
  return html.replace(/<p\b[^>]*>/gi, tag => {
    const title = rule.insertBefore?.[p];
    const extra = rule.additionalParagraph;
    const context = extra?.before === p ? "<p>"+escape(extra.text)+"</p>" : "";
    p++;
    return (title ? "<h2>"+escape(title)+"</h2>" : "") + context + tag;
  });
}

export function publicArticle<T extends {slug: string | null; title: string; body?: string | null; content?: string | null}>(kind: "news" | "blog", row: T): T {
  const path = "/" + kind + "/" + row.slug;
  const rule = rules[path];
  if (!rule) return row;
  const field = kind === "news" && row.body ? "body" : "content";
  const original = row[field] ?? "";
  const revised = editBody(path, original);
  if (revised === original) return row;
  const copy = pageCopy(path);
  const meta = copy ? (kind === "blog" ? {metaDescription:copy.description} : {description:copy.description}) : {};
  return {...row, ...meta, title:rule.headline ?? row.title, [field]:revised};
}
