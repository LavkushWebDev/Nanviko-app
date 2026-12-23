// Original Nanviko artwork. Encode the subset of Rive 7 used by this artboard.
// Object and property IDs follow rive-runtime/include/rive/generated.
import { mkdirSync, writeFileSync, copyFileSync } from "node:fs";
const bytes = [...Buffer.from("RIVE"), 7, 0, 0, 0];
function uint(n) {
  while (n >= 128) {
    bytes.push((n & 127) | 128);
    n >>>= 7;
  }
  bytes.push(n);
}
const floats = new Set([
  7, 8, 13, 14, 15, 16, 17, 18, 20, 21, 24, 25, 26, 58, 70,
]);
function object(type, props = {}) {
  uint(type);
  for (const [k, value] of Object.entries(props)) {
    const key = Number(k);
    uint(key);
    if (typeof value === "string") {
      const text = Buffer.from(value);
      uint(text.length);
      bytes.push(...text);
    } else if (key === 37 || floats.has(key)) {
      const data = Buffer.alloc(4);
      if (key === 37) data.writeUInt32LE(value);
      else data.writeFloatLE(value);
      bytes.push(...data);
    } else uint(value);
  }
  uint(0);
}
object(23);
object(1, { 4: "Nanviko", 7: 240, 8: 200 });
let id = 0;
function component(type, parent, props = {}) {
  object(type, { 5: parent, ...props });
  return ++id;
}
const node = (name, x, y) => component(2, 0, { 4: name, 13: x, 14: y });
function fill(shape, color) {
  component(18, component(20, shape), { 37: parseInt("ff" + color, 16) });
}
function oval(parent, x, y, w, h, color) {
  const shape = component(3, parent, { 13: x, 14: y });
  component(4, shape, { 20: w, 21: h });
  fill(shape, color);
  return shape;
}
function star(parent, y, r, color) {
  const shape = component(3, parent, { 14: y });
  const path = component(16, shape, { 32: 1 });
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI / 2,
      d = i % 2 ? r * 0.59 : r;
    component(5, path, {
      24: d * Math.cos(a),
      25: d * Math.sin(a),
      26: i % 2 ? 6 : 10,
    });
  }
  fill(shape, color);
}
const hero = node("Sunny", 120, 105);
// Rive draws the first sibling on top.
for (const sign of [-1, 1]) {
  oval(hero, sign * 20 - 1, -8, 3, 4, "FFFFFF");
  oval(hero, sign * 20, -5, 9, 14, "3C254C");
  oval(hero, sign * 30, 7, 15, 9, "FF896F");
}
oval(hero, 0, 6, 20, 10, "FFDA42");
oval(hero, 0, 9, 18, 15, "55294F");
star(hero, 0, 76, "FFDA42");
star(hero, 4, 79, "F69A16");
const palette = ["7955D9", "20BFA9", "F576A5", "FFB703", "38AEED"];
const sparks = Array.from({ length: 18 }, (_, i) =>
  oval(0, 120, 100, 7, i % 2 ? 15 : 7, palette[i % 5]),
);
object(31, { 55: "Celebrate", 56: 60, 57: 156, 58: 1, 59: 1 });
function animate(target, tracks) {
  object(25, { 51: target });
  for (const [property, frames] of Object.entries(tracks)) {
    object(26, { 53: Number(property) });
    for (const [time, value] of frames)
      object(30, { 67: time, 68: 1, 70: value });
  }
}
animate(hero, {
  14: [
    [0, 105],
    [10, 96],
    [17, 85],
    [24, 92],
    [33, 113],
    [40, 101],
    [47, 105],
    [80, 96],
    [110, 105],
    [139, 96],
    [156, 105],
  ],
  15: [
    [0, -0.1],
    [13, 0.18],
    [25, -0.11],
    [38, 0.05],
    [49, 0],
  ],
  16: [
    [0, 0.87],
    [13, 1.09],
    [24, 0.97],
    [33, 1.1],
    [45, 1],
  ],
  17: [
    [0, 0.87],
    [13, 1.09],
    [24, 1.03],
    [33, 0.86],
    [45, 1],
  ],
});
sparks.forEach((target, i) => {
  const a = (i * Math.PI) / 9,
    x = Math.cos(a) * 108,
    y = Math.sin(a) * 80,
    start = 6 + (i % 4) * 2;
  animate(target, {
    13: [
      [start, 120],
      [start + 18, 120 + x * 0.8],
      [start + 48, 120 + x],
    ],
    14: [
      [start, 105],
      [start + 18, 90 + y * 0.86],
      [start + 29, 89 + y],
      [start + 48, 130 + y],
    ],
    15: [
      [0, 0],
      [65, 5 + i],
    ],
    18: [
      [0, 0],
      [start, 0],
      [start + 3, 1],
      [start + 30, 1],
      [start + 48, 0],
    ],
  });
});
// Niko's ears, head, eyes, paws and feet pivot independently.
function makeBunny(mood) {
  bytes.splice(8);
  id = 0;
  object(23);
  object(1, { 4: "Niko", 7: 240, 8: 200 });
  const cheer = mood === "cheer",
    hint = mood === "hint";
  const group = (parent, name, x, y) =>
    component(2, parent, { 4: name, 13: x, 14: y });
  const cream = "FFF5E1",
    shadow = "EBB988",
    ink = "392845";
  const body = node("Hop", 120, 119);
  const head = group(body, "Tilt", 0, -14);
  const eyes = group(head, "Blink", 0, -3);
  for (const side of [-1, 1]) {
    oval(eyes, side * 21 - 2, -3, 4, 5, "FFFFFF");
    oval(eyes, side * 21, 0, 12, 17, ink);
    oval(head, side * 33, 8, 16, 8, "FFA2A6");
  }
  const smile = group(head, "Smile", 0, 12);
  oval(head, 0, 4, 9, 6, "AD455E");
  oval(smile, 0, -6, 26, 9, cream);
  oval(smile, 0, 4, 12, 5, "FF8293");
  oval(smile, 0, 0, 22, 15, ink);
  const crown = group(head, "Lucky star", 0, -33);
  star(crown, 0, 18, "FFBE14");
  star(crown, 1, 19, "FF9020");
  oval(head, 0, -2, 110, 84, cream);
  oval(head, 0, 0, 113, 85, shadow);
  const ears = [],
    arms = [],
    feet = [];
  for (const side of [-1, 1]) {
    const ear = group(head, "Ear", side * 22, -22);
    ears.push(ear);
    oval(ear, 0, -18, 16, 46, "FFA1AA");
    oval(ear, 0, -18, 29, 62, cream);
    oval(ear, 0, -18, 32, 65, shadow);
    const paw = group(body, "Wave", side * 32, 22);
    arms.push(paw);
    oval(paw, 0, -22, 10, 12, "FFB3AA");
    oval(paw, 0, -16, 21, 41, cream);
    oval(paw, 0, -16, 24, 44, shadow);
    const foot = group(body, "Kick", side * 21, 56);
    feet.push(foot);
    oval(foot, 0, 0, 31, 17, cream);
    oval(foot, 0, 2, 33, 18, shadow);
  }
  const medallion = group(body, "Badge", 0, 35);
  star(medallion, 0, 12, "FFE37B");
  oval(body, 0, 26, 79, 63, "8456DA");
  oval(body, 0, 29, 80, 64, "5737A5");
  const floor = oval(0, 120, 190, 103, 12, "CBB8F4");
  object(31, { 55: mood, 56: 60, 57: 180, 58: 1, 59: 1 });
  const jump = cheer ? 23 : hint ? 2 : 9;
  const lift = [
    [0, 0],
    [9, -3],
    [17, jump * 0.8],
    [24, jump],
    [31, jump * 0.8],
    [40, 0],
    [45, -3],
    [55, 0],
    [68, jump * 0.55],
    [82, 0],
    [98, 3],
    [120, 0],
    [148, 5],
    [180, 0],
  ];
  animate(body, {
    14: lift.map(([t, y]) => [t, 117 - y]),
    15: [
      [0, 0],
      [23, -0.08],
      [45, 0],
      [69, 0.08],
      [93, 0],
      [180, 0],
    ],
  });
  animate(head, {
    15: [
      [0, 0],
      [19, hint ? 0.32 : -0.14],
      [50, 0],
      [86, 0.18],
      [123, 0.12],
      [160, -0.1],
      [180, 0],
    ],
  });
  animate(eyes, {
    17: [
      [0, 1],
      [42, 1],
      [47, 0.08],
      [52, 1],
      [127, 1],
      [132, 0.08],
      [137, 1],
      [180, 1],
    ],
  });
  animate(smile, {
    17: [
      [0, 0.58],
      [17, cheer ? 1.2 : 1],
      [45, 0.6],
      [69, 1],
      [88, 0.55],
      [140, 0.8],
      [180, 0.58],
    ],
  });
  for (const [i, side] of [-1, 1].entries()) {
    animate(ears[i], {
      15: [
        [0, 0.22],
        [15, 0.49],
        [30, 0.13],
        [43, 0.57],
        [56, 0.22],
        [77, 0.46],
        [91, 0.14],
        [120, 0.24],
        [157, 0.37],
        [180, 0.22],
      ].map(([t, a]) => [t, side * a]),
    });
    const wave = cheer || i === 1;
    animate(arms[i], {
      15: (wave
        ? [
            [0, 1.8],
            [15, 0.58],
            [26, 1.3],
            [38, 0.51],
            [51, 1.24],
            [65, 0.62],
            [83, 1.8],
            [109, 2.3],
            [145, 1.8],
            [180, 1.8],
          ]
        : [
            [0, 2.36],
            [25, 1.75],
            [50, 2.32],
            [81, 2],
            [132, 2.45],
            [180, 2.36],
          ]
      ).map(([t, a]) => [t, side * a]),
    });
    animate(feet[i], {
      15: [
        [0, 0],
        [24, side * 0.52],
        [41, 0],
        [68, -side * 0.31],
        [83, 0],
        [180, 0],
      ],
    });
  }
  animate(floor, {
    16: lift.map(([t, y]) => [t, 1 - y * 0.013]),
    18: lift.map(([t, y]) => [t, 0.55 - y * 0.012]),
  });
  finish(mood);
}
function finish(name) {
  object(53, { 55: "Reward" });
  object(57, { 138: "Motion" });
  object(63);
  object(65, { 151: 3 });
  object(62);
  object(64);
  object(61, { 149: 0 });
  writeFileSync("public/" + name + ".riv", Buffer.from(bytes));
  sources.push(
    "  " + name + ": new Uint8Array([" + bytes.join(",") + "]).buffer,",
  );
}
const sources = [];
mkdirSync("public", { recursive: true });
finish("sunny");
for (const mood of ["wave", "cheer", "hint"]) makeBunny(mood);
writeFileSync(
  "data/sunny.ts",
  "// Generated by scripts/star.mjs.\nexport const clips = {\n" +
    sources.join("\n") +
    "\n};\n\n",
);
copyFileSync("node_modules/@rive-app/canvas/rive.wasm", "public/rive.wasm");

