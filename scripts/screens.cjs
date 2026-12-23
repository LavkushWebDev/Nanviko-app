const {
  React,
  renderToStaticMarkup,
  assert,
  setId,
  setWidth,
} = require("./native-mocks.cjs");
const { usePrefs } = require("../store/preferences");
let count = 0;
function screen(route, param = "abc") {
  setId(param);
  const html = renderToStaticMarkup(
    React.createElement(require("../app/" + route).default),
  );
  assert(html.length > 60, route);
  count++;
}
for (const lang of ["en", "hi"])
  for (const width of [320, 800, 1024]) {
    setWidth(width);
    usePrefs.setState({ lang, age: 5 });
    for (const name of [
      "welcome",
      "parents",
      "progress",
      "(tabs)/index",
      "(tabs)/learn",
      "(tabs)/play",
      "(tabs)/stories",
      "(tabs)/rewards",
    ])
      screen(name);
    for (const topic of require("../data/lessons.json")) {
      screen("topic", topic.id);
      screen("lesson", topic.items.at(-1).id);
      screen("quiz", topic.id);
    }
    screen("quiz", "daily");
    for (let i = 0; i < 10; i++) screen("game", String(i));
    for (let i = 0; i < 3; i++) screen("story", String(i));
  }
console.log(count + " mocked screen renders passed");
