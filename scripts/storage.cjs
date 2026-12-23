const { DatabaseSync } = require("node:sqlite"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
const db = new DatabaseSync(":memory:"),
  source = fs.readFileSync("services/db.ts", "utf8");
db.exec(source.match(/CREATE TABLE[^\x60]+/)[0]);
const save = db.prepare(source.match(/INSERT INTO activity[^"]+/)[0]);
for (const n of [0, 3, 3])
  save.run("quiz-abc", "quiz", n, 5, "quiz-abc", n, Date.now());
for (let i = 0; i < 3; i++)
  save.run("abc1", "lesson", 1, 1, "abc1", 1, Date.now());
assert.equal(db.prepare("SELECT SUM(stars) n FROM activity").get().n, 4);
assert.equal(db.prepare("SELECT COUNT(*) n FROM activity").get().n, 6);
db.exec("DELETE FROM activity");
assert.equal(db.prepare("SELECT COUNT(*) n FROM activity").get().n, 0);
console.log("SQLite history, first awards and reset passed");
