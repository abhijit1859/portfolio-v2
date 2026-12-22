import { readFile } from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";

export async function getMdxHtml(kind: "notes" | "projects", slug: string) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    const source = await readFile(path.join(process.cwd(), "src", "content", kind, `${slug}.mdx`), "utf8");
    return marked.parse(source, { mangle: false, headerIds: false });
  } catch {
    return null;
  }
}
