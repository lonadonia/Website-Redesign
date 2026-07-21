import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const outputDirectory = join(process.cwd(), ".next", "server", "app");

async function findHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return findHtmlFiles(path);
    return entry.isFile() && entry.name.endsWith(".html") ? [path] : [];
  }));
  return nested.flat();
}

const files = await findHtmlFiles(outputDirectory);
let removedScripts = 0;

for (const file of files) {
  const source = await readFile(file, "utf8");
  const withoutScriptPreloads = source.replace(
    /<link\b(?=[^>]*\brel=["'](?:preload|modulepreload)["'])(?=[^>]*\bas=["']script["'])[^>]*\/?>(?:<\/link>)?/gi,
    "",
  );
  const output = withoutScriptPreloads.replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, (script, attributes) => {
    const keepStructuredData = /type=["']application\/ld\+json["']/i.test(attributes);
    const keepEllipsysUi = /src=["']\/ellipsys-ui\.js["']/i.test(attributes);
    if (keepStructuredData || keepEllipsysUi) return script;
    removedScripts += 1;
    return "";
  });
  await writeFile(file, output, "utf8");
}

console.log(`Static runtime optimization: removed ${removedScripts} unused hydration scripts from ${files.length} HTML files.`);
