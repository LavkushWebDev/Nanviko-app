const { mock, assert } = require("./native-mocks.cjs");
mock["expo-speech"].__esModule = true;
const { usePrefs } = require("../store/preferences");
const { useVoiceStore } = require("../store/voiceStore");
const { guide, stopVoice } = require("../services/voice");
const { items } = require("../utils/content");
const { pronunciation } = require("../hooks/useVoice");
const clips = [],
  spoken = [];
const owner = Symbol(),
  other = Symbol();
const en = pronunciation(items.abc4, "en");
const hi = pronunciation(items.abc4, "hi");
const grapes = pronunciation(items.abc6, "hi");
assert.equal(en.text, "E for Elephant");
assert.equal(hi.text, "हाथी");
assert.equal(pronunciation(items.abc6, "en").text, "G for Grapes");
assert.equal(grapes.text, "अंगूर");
assert(!grapes.recorded && en.recorded && hi.recorded);
mock["expo-audio"].createAudioPlayer = () => {
  const entry = {};
  clips.push(entry);
  return {
    addListener: (_, fn) => {
      entry.emit = fn;
      return {
        remove() {
          entry.cleaned = true;
        },
      };
    },
    play() {
      entry.emit({ playing: true });
    },
    pause() {},
    release() {},
    remove() {
      entry.removed = true;
    },
  };
};
const speech = mock["expo-speech"];
speech.stop = async () => {};
speech.getAvailableVoicesAsync = async () => [];
speech.speak = (text, callbacks) => spoken.push({ text, callbacks });
const voice = {
  identifier: "female local",
  language: "hi-IN",
  name: "Teacher",
};
(async () => {
  await guide(owner, en);
  await guide(owner, en);
  assert.equal(clips.length, 1);
  assert(useVoiceStore.getState().speaking);
  await guide(owner, hi);
  assert(clips[0].removed && clips[0].cleaned);
  clips[0].emit({ didJustFinish: true });
  assert(useVoiceStore.getState().speaking);
  clips[1].emit({ didJustFinish: true });
  assert(!useVoiceStore.getState().speaking);
  await guide(owner, grapes);
  assert.equal(clips.length, 3);
  let resume;
  speech.getAvailableVoicesAsync = () => new Promise((done) => (resume = done));
  const pending = guide(owner, { lang: "hi", text: "नमस्ते" });
  await guide(other, en);
  resume([voice]);
  await pending;
  assert.equal(spoken.length, 0);
  stopVoice(owner);
  assert(useVoiceStore.getState().speaking);
  stopVoice(other);
  speech.getAvailableVoicesAsync = async () => [voice];
  await guide(owner, grapes);
  const { callbacks } = spoken[0];
  callbacks.onStart();
  assert(useVoiceStore.getState().speaking);
  callbacks.onDone();
  callbacks.onError(new Error("late event"));
  assert.equal(clips.length, 4);
  assert(!useVoiceStore.getState().speaking);
  await guide(owner, grapes);
  spoken[1].callbacks.onError(new Error("offline"));
  assert.equal(clips.length, 5);
  stopVoice();
  await guide(owner, grapes, "welcome");
  stopVoice();
  await guide(other, grapes, "welcome");
  assert.equal(spoken.length, 3);
  usePrefs.setState({ sound: false });
  await guide(other, en);
  assert.equal(clips.length, 5);
  console.log(
    "Voice playback, stale callbacks, switching languages, one welcome, fallback and mute passed",
  );
})().finally(() => stopVoice());
