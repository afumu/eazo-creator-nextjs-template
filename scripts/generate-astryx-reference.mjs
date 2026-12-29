// Run from the template root after updating Astryx. Never run on App creation.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const dir = "references/astryx";
const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const version = read("node_modules/@astryxdesign/core/package.json").version;
const manifest = read("package.json");
if (version !== read("node_modules/@astryxdesign/cli/package.json").version ||
    version !== manifest.dependencies["@astryxdesign/core"] ||
    version !== manifest.devDependencies["@astryxdesign/cli"]) {
  throw Error("Install matching pinned Astryx core and CLI before generating references.");
}

function query(...names) {
  const cli = "node_modules/@astryxdesign/cli/clients/cli/bin/astryx.mjs";
  return JSON.parse(execFileSync(process.execPath, [cli, "component", ...names, "--json"],
    { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 })).data;
}

const names = Object.values(query().components).flat().map(c => c.name).sort();
const components = {};
for (let offset = 0; offset < names.length; offset += 90) {
  const batch = names.slice(offset, offset + 90);
  const report = query(...batch);
  const details = batch.length === 1 ? [report] : report.results.map(r => r.result.data);
  for (const d of details) {
    const props = d.props ?? d.components?.find(c => c.name === d.name)?.props;
    const examples = (d.examples ?? []).filter(e => e.code?.trim())
      .sort((a, b) => a.code.length - b.code.length).slice(0, 1)
      .map(e => ({ code: e.code.trim() }));
    components[d.name] = {
      name: d.name, import: d.import,
      props: props?.map(({ name, type, required }) => ({ name, type, ...(required && { required: true }) })),
      ...(d.subComponentOf && { parent: d.subComponentOf }),
      ...(examples.length && { examples }),
    };
  }
}
const aliases = read(dir + "/aliases.json");
for (const [alias, name] of Object.entries(aliases)) {
  if (Object.hasOwn(components, alias) || !Object.hasOwn(components, name))
    throw Error("Review alias " + alias + " for this release.");
}
const groups = {
  Layout: "VStack HStack Grid GridSpan Section FormLayout Divider",
  Content: "Heading Text Icon Badge Card Avatar AvatarGroup List ListItem EmptyState ProgressBar",
  Actions: "Button IconButton ButtonGroup Link Dialog DialogHeader BottomSheet",
  Forms: "TextInput NumberInput TextArea Selector SelectorOption DateInput Calendar Switch CheckboxInput",
  Navigation: "SegmentedControl SegmentedControlItem TabList Tab",
};
const visualProps = {
  Section: ["variant", "padding", "dividers"],
  Card: ["variant", "padding", "elevation"],
  List: ["hasDividers", "edge", "density"],
  ListItem: ["description", "startContent", "endContent", "align"],
};
const lines = [
  "# Astryx " + version + " · common components",
  "",
  "Generated from the installed CLI. Regenerate with `node scripts/generate-astryx-reference.mjs` after dependency upgrades.",
  "Each line gives the named export, its module under `@astryxdesign/core/`, and selected props. ! means required.",
  "Aliases are name suggestions only. Use the target's actual props.",
  Object.entries(aliases).map(([a,b]) => a + " → " + b).join(", "),
];
for (const [group, list] of Object.entries(groups)) {
  lines.push("", "## " + group, "");
  for (const name of list.split(" ")) {
    const c = components[name];
    const fields = (c.props ?? []).filter(p => p.required || visualProps[name]?.includes(p.name) ||
      ["value", "onChange", "onClick", "onOpenChange", "isOpen", "children", "label", "gap"].includes(p.name));
    lines.push("- `" + name + " from " + c.import.replace("@astryxdesign/core/", "") + "` " +
      fields.map(p => p.name + (p.required ? "!" : "") + ": " + p.type.replace(/\s+/g," ")).join(", "));
  }
}
writeFileSync(dir + "/components.json", JSON.stringify({ format: 1, version, components }) + "\n");
writeFileSync(dir + "/essentials.md", lines.join("\n") + "\n");
console.log("Generated Astryx", version, Object.keys(components).length, "entries");
