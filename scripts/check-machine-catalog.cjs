const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const test = require("node:test");
const ts = require("typescript");
function load(relative) {
  const module = { exports: {} };
  const source = fs.readFileSync(path.join(__dirname, "..", relative), "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  new Function("module", "exports", compiled)(module, module.exports);
  return module.exports;
}
const { filterInjectionGroups, normalizeModelQuery } = load(
  "src/lib/catalogFilters.ts",
);
const { injectionModelGroups } = load("src/data/machineFamilies.ts");
const { machines } = load("src/data/catalog.ts");
const source = require("../docs/data/shibaura-sxiii-2026-12-03.json");
const models = (groups) => groups.flatMap((group) => group.models);
test("all documented models remain available with empty filters", () =>
  assert.equal(
    models(filterInjectionGroups(injectionModelGroups, "", "all")).length,
    17,
  ));
test("model search ignores case, spaces and separators", () =>
  assert.deepEqual(
    models(filterInjectionGroups(injectionModelGroups, "ec-250 sx iii v70", "all")),
    ["EC250SXIIIV70"],
  ));
test("partial search finds the model without requiring its series", () =>
  assert.deepEqual(
    models(filterInjectionGroups(injectionModelGroups, "250", "all")),
    ["EC250SXIIIV70"],
  ));
test("format and model search are combined", () =>
  assert.equal(
    models(
      filterInjectionGroups(injectionModelGroups, "EC720", "Petit tonnage"),
    ).length,
    0,
  ));
test("format filters return only their group", () => {
  const filtered = filterInjectionGroups(
    injectionModelGroups,
    "",
    "Petit tonnage",
  );
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].models.length, 7);
  assert.ok(filtered[0].models.includes("EC30SXIIV50"));
});
test("unknown models return an empty result", () =>
  assert.equal(
    filterInjectionGroups(injectionModelGroups, "EC999999", "all").length,
    0,
  ));
test("searching does not mutate the catalog", () => {
  const before = JSON.stringify(injectionModelGroups);
  filterInjectionGroups(injectionModelGroups, "EC250", "all");
  assert.equal(JSON.stringify(injectionModelGroups), before);
});
test("normalization tolerates accents and empty input", () => {
  assert.equal(normalizeModelQuery("é c 250"), "EC250");
  assert.equal(normalizeModelQuery(""), "");
});


test("catalog contains exactly the models listed on the French Shibaura source", () => {
  assert.deepEqual(machines.map(machine => machine.name), source.models.map(machine => machine.name));
  assert.deepEqual(models(injectionModelGroups), machines.map(machine => machine.name));
  assert.equal(new Set(machines.map(machine => machine.slug)).size, 17);
});

test("each model preserves its own metric values, source and specification document", () => {
  for (const original of source.models) {
    const machine = machines.find(item => item.slug === original.slug);
    assert.ok(machine, original.name);
    assert.deepEqual(machine.specifications.map(item => item.value), original.specs.map(item => item.value));
    assert.equal(machine.sourceUrl, original.sourceUrl);
    assert.equal(machine.specificationPdf, original.specificationPdf);
    assert.equal(machine.series, original.series);
    assert.equal(machine.controller, original.controller);
    assert.ok(fs.existsSync(path.join(__dirname, '..', 'public', machine.image)));
  }
});

test("EC30 retains SXII/V50 and missing EC950 PDF is not invented", () => {
  const small = machines.find(machine => machine.slug === 'ec30sxiiv50');
  assert.equal(small.series, 'SXII');
  assert.equal(small.controller, 'V50');
  assert.equal(machines.find(machine => machine.slug === 'ec950sxiiiv70').specificationPdf, null);
});

const { formatMachineSpecification } = load("src/lib/machineSpecifications.ts");
test("French display preserves range endpoints and handles source dimension separators", () => {
  assert.equal(formatMachineSpecification("145 to 1063"), "145 à 1\u202f063");
  assert.equal(formatMachineSpecification("1300 \u0445 1300"), "1\u202f300 × 1\u202f300");
  assert.equal(formatMachineSpecification("610 x 560"), "610 × 560");
  assert.equal(formatMachineSpecification("30"), "30");
});
