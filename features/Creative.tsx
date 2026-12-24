import { usePrefs } from "@/store/preferences";
import { messages } from "@/constants/voiceMessages";
import { useVoiceGuidance } from "@/hooks/useVoiceGuidance";
import { AnimatedMascot } from "@/components/mascot/AnimatedMascot";
import { MascotSpeechBubble } from "@/components/mascot/MascotSpeechBubble";
import { Picture } from "@/components/Picture";
import { memo, useRef, useEffect, useState } from "react";
import { View, GestureResponderEvent, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path, Circle } from "react-native-svg";
import { AppButton, ScreenHeader, T, s, Grid } from "@/components/ui";
import { ResultModal } from "@/components/ResultModal";
import { useText } from "@/store/preferences";
import { record } from "@/store/progress";
import { shuffle } from "@/utils/content";
import { c } from "@/constants/theme";
const Stroke = memo(function Stroke({
  d,
  color,
}: {
  d: string;
  color: string;
}) {
  return (
    <Path
      d={d}
      stroke={color}
      strokeWidth={12}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  );
});
const deck = () => shuffle(["🍒", "🍉", "🍇", "🍒", "🍉", "🍇"]);
export function Creative({
  title,
  memory,
}: {
  title: string;
  memory: boolean;
}) {
  const [cards, set] = useState(deck),
    [open, flip] = useState<number[]>([]),
    [matched, match] = useState<number[]>([]),
    [result, finish] = useState(""),
    [lines, draw] = useState<{ color: string; d: string }[]>([]),
    [color, pick] = useState(c.purple),
    [drawing, drag] = useState(false),
    t = useText();
  const lang = usePrefs((s) => s.lang);
  const intro = (memory ? messages.memory : messages.paint)[lang];
  const say = useVoiceGuidance(result ? messages.finish[lang] : intro);
  async function win() {
    const n = await record(memory ? "game4" : "game9", "game");
    if (n >= 0) finish("+" + n + " ⭐");
  }
  useEffect(() => {
    if (open.length !== 2) return;
    const [a, b] = open;
    const timer = setTimeout(() => {
      if (matched.length !== 4 || cards[a] !== cards[b])
        say((cards[a] === cards[b] ? messages.correct : messages.retry)[lang]);
      if (cards[a] === cards[b]) {
        match([...matched, a, b]);
        if (matched.length === 4) void win();
      }
      flip([]);
    }, 650);
    return () => clearTimeout(timer);
  }, [open, cards]);
  function restart() {
    flip([]);
    match([]);
    set(deck());
    draw([]);
    finish("");
  }
  const lastPoint = useRef({ x: 0, y: 0 });
  function stroke(e: GestureResponderEvent, first = false) {
    const x = Math.round(e.nativeEvent.locationX),
      y = Math.round(e.nativeEvent.locationY);
    if (
      !first &&
      Math.abs(x - lastPoint.current.x) + Math.abs(y - lastPoint.current.y) < 3
    )
      return;
    lastPoint.current = { x, y };
    const p = x + " " + y;
    draw((old) => {
      if (first) return [...old, { color, d: "M" + p + " l0.1 0" }];
      if (!old.length) return old;
      const next = old.slice();
      const line = old[old.length - 1];
      next[next.length - 1] = { ...line, d: line.d + " L" + p };
      return next;
    });
  }
  return (
    <SafeAreaView style={s.fill}>
      <ScrollView scrollEnabled={!drawing} contentContainerStyle={s.body}>
        <ScreenHeader title={title} />
        <View style={s.row}>
          <AnimatedMascot
            size={85}
            expression={open.length ? "thinking" : "encouraging"}
          />
          <MascotSpeechBubble text={intro} replay={() => say(intro)} />
        </View>
        {memory ? (
          <>
            <Grid>
              {cards.map((x, i) => (
                <AppButton
                  key={i}
                  bg={matched.includes(i) ? "#B4F6D8" : c.lilac}
                  label={
                    matched.includes(i) || open.includes(i)
                      ? (
                          {
                            "🍒": t("Cherries", "चेरी"),
                            "🍉": t("Watermelon", "तरबूज"),
                            "🍇": t("Grapes", "अंगूर"),
                          } as Record<string, string>
                        )[x]
                      : t("Card ", "पत्ता ") + (i + 1)
                  }
                  onPress={() => {
                    if (
                      open.length < 2 &&
                      !matched.includes(i) &&
                      !open.includes(i)
                    )
                      flip([...open, i]);
                  }}
                >
                  <View style={{ height: 90, justifyContent: "center" }}>
                    {matched.includes(i) || open.includes(i) ? (
                      <Picture art={x} size={88} animate />
                    ) : (
                      <T size={44} bold color={c.purple}>
                        ?
                      </T>
                    )}
                  </View>
                </AppButton>
              ))}
            </Grid>
          </>
        ) : (
          <>
            <T>
              {t(
                "Pick a color and draw a sunny face!",
                "रंग चुनें और हँसता सूरज बनाएँ!",
              )}
            </T>
            <View style={[s.row, { flexWrap: "wrap" }]}>
              {[c.purple, c.mint, c.pink, c.sun, c.ink].map((v, i) => (
                <AppButton
                  key={v}
                  bg={v}
                  label={
                    [
                      "Purple बैंगनी",
                      "Green हरा",
                      "Pink गुलाबी",
                      "Yellow पीला",
                      "Black काला",
                    ][i]
                  }
                  onPress={() => pick(v)}
                >
                  <T color="white">{color === v ? "✓" : " "}</T>
                </AppButton>
              ))}
            </View>
            <View
              style={{
                height: 320,
                backgroundColor: "white",
                borderRadius: 20,
                overflow: "hidden",
              }}
              onStartShouldSetResponder={() => true}
              onResponderGrant={(e) => {
                drag(true);
                stroke(e, true);
              }}
              onResponderMove={(e) => stroke(e)}
              onResponderRelease={() => drag(false)}
              onResponderTerminate={() => drag(false)}
            >
              <Svg pointerEvents="none" width="100%" height="100%">
                <Circle
                  cx="50%"
                  cy="50%"
                  r={96}
                  fill="none"
                  stroke="#DDD5F4"
                  strokeWidth={4}
                />
                {lines.map((x, i) => (
                  <Stroke key={i} {...x} />
                ))}
              </Svg>
            </View>
            <AppButton
              label={t("Undo", "पिछली रेखा हटाएँ")}
              bg={c.lilac}
              onPress={() => draw(lines.slice(0, -1))}
            />
            <AppButton
              disabled={!lines.length}
              label={t("Finished", "पूरा हुआ")}
              onPress={win}
            />
          </>
        )}
        <AppButton
          bg={c.lilac}
          label={t("Restart", "फिर शुरू करें")}
          onPress={restart}
        />
        <ResultModal result={result} restart={restart} />
      </ScrollView>
    </SafeAreaView>
  );
}
