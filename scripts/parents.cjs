const { mock, React, assert } = require("./native-mocks.cjs");
const states = [];
let cursor;
React.useState = (init) => {
  const i = cursor++;
  if (!(i in states)) states[i] = typeof init === "function" ? init() : init;
  return [states[i], (x) => (states[i] = x)];
};
React.useEffect = () => {};
React.useCallback = (fn) => fn;
React.useDebugValue = () => {};
React.useSyncExternalStore = (_, read) => read();
let saved,
  deleted = 0;
mock["@react-native-async-storage/async-storage"] = {
  setItem: async (k, v) => (saved = v),
  getItem: async () => saved,
};
const prefs = require("../store/preferences");
mock["@/store/progress"] = {
  useProgress: () => ({ stars: 5, rows: [], done: new Set() }),
  reset: () => {
    deleted++;
  },
};
const Parents = require("../app/parents").default;
function render() {
  cursor = 0;
  const elements = [];
  function visit(x) {
    if (Array.isArray(x)) return x.forEach(visit);
    if (!x?.props) return;
    elements.push(x.props);
    visit(x.props.children);
  }
  visit(Parents());
  return elements;
}
function tap(label) {
  const p = render().find((p) => p.label === label);
  assert(p, label);
  p.onPress();
}
function answer(n) {
  render()
    .find((p) => p.onChangeText)
    .onChangeText(String(n));
  tap("Unlock");
}
(async () => {
  render();
  answer(0);
  assert.equal(states[0], "gate");
  answer(states[1][0] * states[1][1]);
  assert.equal(states[0], "home");
  tap("Settings");
  tap("Sound on · Turn off");
  tap("हिन्दी में बदलें");
  assert.equal(JSON.parse(saved).sound, false);
  assert.equal(JSON.parse(saved).lang, "hi");
  tap("प्रगति मिटाएँ");
  assert.equal(states[0], "confirm");
  tap("रद्द करें");
  assert.equal(deleted, 0);
  tap("प्रगति मिटाएँ");
  tap("प्रगति मिटाएँ");
  assert.equal(deleted, 1);
  console.log(
    "Isolated parent gate, settings save, cancel and confirm handlers passed",
  );
})();
