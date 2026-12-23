const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  ts = require("typescript");
require.extensions[".ts"] = (mod, file) =>
  mod._compile(
    ts.transpileModule(
      fs.readFileSync(file, "utf8").replaceAll("@/data/", "../data/"),
      {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          esModuleInterop: true,
          target: ts.ScriptTarget.ES2022,
        },
      },
    ).outputText,
    file,
  );
const { items, topics, all } = require("../utils/content.ts"),
  { generateGame } = require("../utils/game.ts");
assert.equal(topics.length, 16);
assert.equal(all.length, Object.keys(items).length);
assert.equal(topics[2].items.length, 100);
for (const q of require("../data/questions.json")) {
  assert(q.options.includes(q.answer));
  assert.equal(
    new Set(
      q.options.map(
        (id) =>
          items[id].art +
          (q.topic === "hindi" ? items[id].hi.split(" ")[0] : ""),
      ),
    ).size,
    3,
  );
  for (const l of ["en", "hi"])
    assert(fs.statSync("assets/audio/" + q.answer + l + ".mp3").size > 500);
}
for (const id of [0, 1, 2, 3, 5, 6, 7, 8])
  for (const age of [3, 8])
    for (const lang of ["en", "hi"])
      for (const q of generateGame(id, lang, age)) {
        assert(q.options.includes(q.answer));
        assert.equal(new Set(q.options).size, 3);
      }
assert.equal(require("../data/games.json").length, 10);
assert(require("../data/stories.json").every((x) => x.pages.length === 3));
console.log("Content, audio files and question generation passed");

const { columnsFor } = require("../utils/layout.ts");
for (const [w, n] of [
  [320, 2],
  [360, 2],
  [599, 2],
  [600, 3],
  [800, 3],
  [1024, 4],
  [1280, 4],
]) {
  assert.equal(columnsFor(w), n);
  assert((Math.min(w, 960) - 32) / n - 12 >= 48);
  assert((w - 8) / 5 >= 48);
}
console.log("Phone and tablet column counts and nominal touch widths passed");
