const fs = require("node:fs"),
  path = require("node:path"),
  Module = require("node:module"),
  ts = require("typescript"),
  assert = require("node:assert/strict");
const { DatabaseSync } = require("node:sqlite");
global.fetch = () => {
  throw Error("Unexpected network request");
};
const tmp = fs.mkdtempSync(path.join(require("os").tmpdir(), "nanviko-test-"));
const file = path.join(tmp, "isolated.sqlite");
let db;
const orig = Module._load;
Module._load = function (name, parent, main) {
  if (name === "react-native")
    return {
      Alert: {
        alert: (msg) => {
          throw Error(msg);
        },
      },
    };
  if (name === "expo-sqlite")
    return {
      openDatabaseAsync: async () => {
        db = new DatabaseSync(file);
        return {
          execAsync: (sql) => db.exec(sql),
          runAsync: (sql, ...args) => ({
            lastInsertRowId: db.prepare(sql).run(...args).lastInsertRowid,
          }),
          getAllAsync: (sql, ...args) => db.prepare(sql).all(...args),
          getFirstAsync: (sql, ...args) => db.prepare(sql).get(...args),
        };
      },
    };
  return orig.call(
    this,
    name.startsWith("@/") ? path.resolve(name.slice(2)) : name,
    parent,
    main,
  );
};
require.extensions[".ts"] = (m, f) =>
  m._compile(
    ts.transpileModule(fs.readFileSync(f, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText,
    f,
  );
const { boot, record, useProgress } = require("../store/progress");
(async () => {
  await boot();
  const cases = [
    ["quiz-animals", "quiz", 4, 5],
    ["game4", "game", 1, 1],
    ["story0", "story", 1, 1],
  ];
  for (const args of cases) await record(...args);
  assert.equal(useProgress.getState().stars, 5);
  db.close();
  useProgress.setState({ rows: [], done: new Set(), stars: 0 });
  await boot();
  assert.equal(useProgress.getState().stars, 5);
  for (const args of cases) assert.equal(await record(...args), 0);
  assert.equal(useProgress.getState().stars, 5);
  assert.equal(useProgress.getState().rows.length, 6);
  console.log(
    "Isolated SQLite DB: 5 stars before and after reopen. Repeats added 0 stars. History retained all 6 attempts.",
  );
  await record("abc0", "lesson");
  assert(useProgress.getState().done.has("abc0"));
  assert.equal(
    useProgress.getState().rows.find((a) => a.kind === "quiz").score,
    4,
  );

  const { showPage, pageSize, reset } = require("../store/progress");
  const lessonSet = useProgress.getState().done;
  const awards = await Promise.all(
    Array.from({ length: 45 }, () => record("quiz-repeat", "quiz", 2, 5)),
  );
  assert.equal(
    awards.reduce((s, v) => s + v, 0),
    3,
  );
  assert.equal(useProgress.getState().done, lessonSet);
  assert.equal(useProgress.getState().rows.length, pageSize);
  db.close();
  await boot();
  const stats = useProgress.getState();
  assert.equal(stats.stars, 9);
  assert.equal(stats.correct, 98);
  assert.equal(stats.questions, 235);
  assert.equal(stats.count, 52);
  assert.equal(stats.last, "abc0");
  assert.equal(stats.rows.length, pageSize);
  await showPage(40);
  assert.equal(useProgress.getState().rows.length, 12);
  assert.equal(useProgress.getState().rows.at(-1).key, "quiz-animals");
  await showPage(0);
  console.log(
    "SQL totals, 20-row history, simultaneous submissions and lesson selector stability passed",
  );
  await reset();
  db.close();
  await boot();
  assert.equal(useProgress.getState().rows.length, 0);
  assert.equal(useProgress.getState().stars, 0);
  assert.equal(useProgress.getState().done.size, 0);
  console.log("Reset, lesson and quiz score checks passed");
  db.close();
  fs.unlinkSync(file);
  fs.rmdirSync(tmp);
})();
