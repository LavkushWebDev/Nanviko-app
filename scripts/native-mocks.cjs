// Render route trees without Android. Native primitives become lightweight containers.
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const assert = require("node:assert/strict");
const ts = require("typescript");
const load = Module._load;
const root = process.cwd();
let width = 320,
  id = "abc";
const container = ({ children }) => React.createElement("div", null, children);
const blank = () => null;
const animated = {
  delay() {
    return this;
  },
  duration() {
    return this;
  },
};
class AnimatedValue {
  interpolate() {
    return 0;
  }
}
const mock = {
  "@rive-app/react-native": {
    useRiveFile: () => ({ riveFile: null }),
    RiveView: blank,
  },
  "react-native": {
    FlatList: ({ data, renderItem, ListHeaderComponent }) =>
      React.createElement(
        "div",
        null,
        ListHeaderComponent,
        ...data.map((item, index) => renderItem({ item, index })),
      ),
    View: container,
    Text: container,
    Image: blank,
    StyleSheet: { create: (s) => s },
    Pressable: container,
    ScrollView: container,
    TextInput: blank,
    Modal: ({ visible, children }) => (visible ? children : null),
    Platform: { OS: "web" },
    Animated: { Value: AnimatedValue, View: container },
    useWindowDimensions: () => ({ width, height: 700 }),
  },
  "expo-router": {
    useIsFocused: () => true,
    useLocalSearchParams: () => ({ id }),
  },
  "expo-sqlite": {},
  "expo-speech": {},
  "expo-audio": { useAudioPlayer: () => ({}) },
  "@react-native-async-storage/async-storage": {},
  "react-native-safe-area-context": {
    SafeAreaView: container,
    useSafeAreaInsets: () => ({ left: 0, right: 0, bottom: 0 }),
  },
  "react-native-reanimated": {
    View: container,
    FadeInDown: animated,
    ZoomIn: animated,
    useSharedValue: (value) => ({ value }),
    useAnimatedStyle: (fn) => fn(),
    useReducedMotion: () => false,
  },
  "react-native-svg": new Proxy(
    { __esModule: true, default: container },
    { get: (target, property) => target[property] ?? blank },
  ),
  "lucide-react-native": new Proxy({}, { get: () => blank }),
};
Module._load = function (name, parent, main) {
  if (Object.hasOwn(mock, name)) return mock[name];
  if (/\.(mp3|png)$/.test(name)) return 1;
  return load.call(
    this,
    name.startsWith("@/") ? path.join(root, name.slice(2)) : name,
    parent,
    main,
  );
};
require.extensions[".tsx"] = require.extensions[".ts"] = (m, file) =>
  m._compile(
    ts.transpileModule(fs.readFileSync(file, "utf8"), {
      fileName: file,
      compilerOptions: {
        jsx: ts.JsxEmit.ReactJSX,
        module: ts.ModuleKind.CommonJS,
        esModuleInterop: true,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText,
    file,
  );
module.exports = {
  mock,
  React,
  renderToStaticMarkup,
  assert,
  setId: (value) => (id = value),
  setWidth: (value) => (width = value),
};
