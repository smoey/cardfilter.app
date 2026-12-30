import { register } from "node:module";

const root = process.cwd();
const loaderCode = `
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
const root = ${JSON.stringify(root)};
export async function resolve(specifier, context, nextResolve) {
  let candidate = null;
  if (specifier.startsWith("@/")) {
    candidate = path.join(root, "src", specifier.slice(2));
  } else if (specifier.startsWith(".") && context.parentURL) {
    candidate = path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier);
  }
  if (candidate) {
    for (const c of [candidate, candidate + ".ts", candidate + ".tsx", path.join(candidate, "index.ts")]) {
      if (fs.existsSync(c) && fs.statSync(c).isFile()) {
        return { url: pathToFileURL(c).href, shortCircuit: true };
      }
    }
  }
  return nextResolve(specifier, context);
}
`;
register("data:text/javascript," + encodeURIComponent(loaderCode));
