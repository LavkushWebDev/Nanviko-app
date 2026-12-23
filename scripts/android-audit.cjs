const fs = require("node:fs"),
  assert = require("node:assert/strict"),
  { execFileSync } = require("node:child_process");
const e = require("../app.json").expo,
  profiles = require("../eas.json").build;
const read = (f) => fs.readFileSync(f, "utf8");
const manifest = read("android/app/src/main/AndroidManifest.xml"),
  properties = read("android/gradle.properties");
assert.equal(e.android.package, "com.nanviko.learning");
assert.equal(profiles.preview.android.buildType, "apk");
assert.equal(profiles.preview.distribution, "internal");
assert.equal(profiles.production.android.buildType, "app-bundle");
assert.equal(profiles.production.distribution, "store");
assert(
  !profiles.preview.developmentClient && !profiles.production.developmentClient,
);
for (const [name, v] of Object.entries({
  minSdkVersion: 24,
  targetSdkVersion: 36,
  compileSdkVersion: 36,
})) {
  assert(properties.split(/\r?\n/).includes("android." + name + "=" + v), name);
}
const perms = manifest.match(/<uses-permission\b[^>]+>/g) || [];
for (const perm of e.android.blockedPermissions)
  assert(
    perms.some(
      (tag) =>
        tag.includes('"' + perm + '"') && tag.includes('tools:node="remove"'),
    ),
    perm,
  );
const requested = perms
  .filter((x) => !x.includes('tools:node="remove"'))
  .map((x) => x.match(/android:name="([^"]+)"/)[1]);
assert.deepEqual(requested, ["android.permission.INTERNET"]);
assert(!manifest.includes("com.google.android.gms.ads"));
assert(manifest.includes('android:allowBackup="false"'));
assert(read("services/ads.ts").includes("const adsEnabled = false"));
const output = execFileSync(
  process.execPath,
  [
    "node_modules/expo-modules-autolinking/bin/expo-modules-autolinking",
    "react-native-config",
    "--platform",
    "android",
    "--json",
  ],
  { encoding: "utf8" },
);
const deps = JSON.parse(output).dependencies;
assert(!deps["react-native-google-mobile-ads"]);
for (const name of [
  "@rive-app/react-native",
  "react-native-nitro-modules",
  "react-native-reanimated",
  "react-native-worklets",
  "lottie-react-native",
])
  assert(deps[name], name);
console.log(
  "Source manifest permissions:",
  requested,
  "; native autolinking excludes AdMob; SDK 24/36/36. Inspect the built APK separately.",
);
