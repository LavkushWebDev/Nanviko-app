const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  crypto = require("node:crypto");
const dir = path.resolve(".expo/preview-export");
const { assets, bundle } = JSON.parse(
  fs.readFileSync(path.join(dir, "metadata.json"), "utf8"),
).fileMetadata.android;
const hash = (file) =>
  crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
assert(fs.statSync(path.join(dir, bundle)).size > 0);
const hashes = new Set(assets.map((a) => hash(path.join(dir, a.path))));
for (const folder of ["assets/audio", "assets/pictures"]) {
  const files = fs.readdirSync(folder);
  for (const file of files)
    assert(
      hashes.has(hash(path.join(folder, file))),
      file + " missing or changed",
    );
  console.log(
    folder,
    files.length,
    "source files matched Android export byte-for-byte",
  );
}
assert.equal(assets.filter((a) => a.ext === "mp3").length, 522);
console.log(
  "Hermes bundle",
  bundle,
  fs.statSync(path.join(dir, bundle)).size,
  "bytes",
);
