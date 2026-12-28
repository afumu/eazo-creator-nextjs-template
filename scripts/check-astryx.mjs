// Doctor counts the starter's provider and error pages too. Look for JSX
// in the app's routes and the local modules imported by those routes.
import { readFileSync, realpathSync } from "node:fs";
import { relative, resolve } from "node:path";
import ts from "typescript";

const root = realpathSync("src");
const options = {
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  baseUrl: process.cwd(),
  paths: { "@/*": ["src/*"] },
  allowJs: true,
};
const seen = new Set(["app/astryx-provider.tsx", "components/app-agent-button.tsx"]);

function usesAstryx(file) {
  const path = relative(root, realpathSync(file));
  if (path.startsWith("..") || seen.has(path)) return false;
  seen.add(path);
  const source = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest);
  const imports = new Set();
  const local = new Set();
  function collect(node) {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
      if (node.isTypeOnly || node.importClause?.isTypeOnly) return;
      const spec = node.moduleSpecifier?.text;
      if (spec) local.add(spec);
      const clause = node.importClause;
      if (clause && /^@astryxdesign\/core(?:$|\/(?!theme(?:\/|$)))/.test(spec)) {
        if (clause.name) imports.add(clause.name.text);
        const bindings = clause.namedBindings;
        if (bindings && ts.isNamespaceImport(bindings)) imports.add(bindings.name.text);
        for (const item of bindings?.elements ?? []) {
          if (!item.isTypeOnly && item.propertyName?.text !== "Theme" && item.name.text !== "Theme") {
            imports.add(item.name.text);
          }
        }
      }
    } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
      if (ts.isStringLiteral(node.arguments[0])) local.add(node.arguments[0].text);
    }
    ts.forEachChild(node, collect);
  }
  function hasControl(node) {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText(source).split(".")[0];
      if (imports.has(tag) || tag === "canvas") return true;
      if (node.attributes.properties.some(p => p.name?.text === "data-eazo-immersive")) return true;
    }
    return ts.forEachChild(node, hasControl);
  }
  collect(source);
  if (hasControl(source)) return true;
  for (const spec of local) {
    if (!spec.startsWith(".") && !spec.startsWith("@/")) continue;
    const dep = ts.resolveModuleName(spec, file, options, ts.sys).resolvedModule;
    if (dep && /\.[jt]sx?$/.test(dep.resolvedFileName) && usesAstryx(dep.resolvedFileName)) return true;
  }
  return false;
}

const pages = ts.sys.readDirectory(resolve("src/app"), [".tsx", ".jsx"], [], ["**/page.*"]);
if (!pages.some(usesAstryx)) {
  console.error("No Astryx control or layout found in page JSX. Use Astryx in the actual UI.");
  process.exitCode = 1;
}
