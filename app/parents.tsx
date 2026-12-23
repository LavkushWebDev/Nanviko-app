import { useEffect, useState } from "react";
import { AppState, BackHandler, TextInput } from "react-native";
import { router } from "expo-router";
import {
  Page,
  ScreenHeader,
  T,
  Box,
  AppButton,
  StarBadge,
} from "@/components/ui";
import { useText, usePrefs } from "@/store/preferences";
import { useProgress, reset, pageSize, showPage } from "@/store/progress";
import { items, all, topics } from "@/utils/content";
import games from "@/data/games.json";
import stories from "@/data/stories.json";
import { c, pastel } from "@/constants/theme";
import { Attempt, Lang } from "@/types";
function describe(a: Attempt, l: Lang) {
  if (a.kind === "lesson") return items[a.key]?.[l];
  if (a.kind === "game") return games[Number(a.key.slice(4))]?.[l];
  if (a.kind === "story") return stories[Number(a.key.slice(5))]?.[l];
  return (
    (l === "en" ? "Quiz · " : "क्विज़ · ") +
    (topics.find((x) => x.id === a.key.slice(5))?.[l] ??
      (l === "en" ? "Daily" : "दैनिक"))
  );
}
function challenge() {
  return [
    12 + Math.floor(Math.random() * 8),
    6 + Math.floor(Math.random() * 4),
  ];
}
export default function Parents() {
  const [screen, go] = useState("gate"),
    [[a, b], ask] = useState(challenge),
    [answer, enter] = useState(""),
    [wrong, warn] = useState(false);
  const { lang, sound, set, age, deviceVoice } = usePrefs(),
    { rows, done, stars, offset, count, correct, questions } = useProgress(),
    t = useText();
  useEffect(() => {
    const sub = AppState.addEventListener("change", (s) => {
      if (s !== "active") {
        go("gate");
        enter("");
        ask(challenge());
      }
    });
    return () => sub.remove();
  }, []);
  const subpage = !["gate", "home"].includes(screen);
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (!subpage) return false;
      go(screen === "confirm" ? "settings" : "home");
      return true;
    });
    return () => sub.remove();
  }, [subpage, screen]);
  const settings = t("Settings", "सेटिंग"),
    about = t("About", "परिचय"),
    privacy = t("Privacy policy", "गोपनीयता नीति"),
    parent = t("Parents", "अभिभावक");
  return (
    <Page key={screen}>
      <ScreenHeader
        title={
          screen === "settings" || screen === "confirm"
            ? settings
            : screen === "about"
              ? about
              : screen === "privacy"
                ? privacy
                : parent
        }
        back={!subpage}
      />
      {screen === "gate" ? (
        <>
          <T>
            {t("Ask a grown-up to solve this.", "किसी बड़े से इसे हल करने को कहें।")}
          </T>
          <Box bg={c.lilac}>
            <T bold center size={32}>
              {a} × {b} = ?
            </T>
            <TextInput
              accessibilityLabel={t("Answer", "उत्तर")}
              value={answer}
              keyboardType="number-pad"
              maxLength={3}
              onChangeText={enter}
              style={{
                backgroundColor: "white",
                borderRadius: 16,
                minHeight: 56,
                textAlign: "center",
                fontSize: 24,
              }}
            />
            {wrong && (
              <T color={c.error}>
                {t("Try the new question", "नया सवाल हल करें")}
              </T>
            )}
          </Box>
          <AppButton
            label={t("Unlock", "खोलें")}
            onPress={() => {
              if (Number(answer) === a * b) {
                go("home");
                warn(false);
              } else {
                warn(true);
                ask(challenge());
              }
              enter("");
            }}
          />
        </>
      ) : screen === "home" ? (
        <>
          <Box bg={pastel[1]}>
            <StarBadge n={stars} />
            <T>
              {t("Age", "उम्र")} {age}
            </T>
            <T>
              {t("Completed lessons", "पूरे पाठ")} ·{" "}
              {all.filter((x) => done.has(x.id)).length} / {all.length}
            </T>
            <T>
              {t("Correct quiz answers", "सही उत्तर")} · {correct} / {questions}
            </T>
          </Box>
          <AppButton
            label={t("Lesson progress", "पाठ की प्रगति")}
            onPress={() => router.push("/progress")}
          />
          {[settings, about, privacy].map((title, i) => (
            <AppButton
              key={i}
              label={title}
              bg={pastel[i]}
              onPress={() => go(["settings", "about", "privacy"][i])}
            />
          ))}
          <T bold size={23}>
            {t("Recent activity", "गतिविधियाँ")}
          </T>
          {!rows.length && (
            <T>{t("No activities yet.", "अभी कोई गतिविधि नहीं है।")}</T>
          )}
          {rows.map((x, i) => (
            <Box key={i}>
              <T bold>
                {describe(x, lang)} · {x.score}/{x.total} · +{x.stars} ⭐
              </T>
              <T size={14}>
                {new Date(x.time).toLocaleString(
                  lang === "en" ? "en-IN" : "hi-IN",
                )}
              </T>
            </Box>
          ))}
          {offset > 0 && (
            <AppButton
              label={t("Newer", "नई गतिविधियाँ")}
              onPress={() => showPage(offset - pageSize)}
            />
          )}
          {offset + rows.length < count && (
            <AppButton
              label={t("More", "और देखें")}
              onPress={() => showPage(offset + pageSize)}
            />
          )}
        </>
      ) : screen === "settings" ? (
        <>
          <AppButton
            label={lang === "en" ? "हिन्दी में बदलें" : "Switch to English"}
            onPress={() => set({ lang: lang === "en" ? "hi" : "en" })}
          />
          <AppButton
            label={
              sound
                ? t("Sound on · Turn off", "आवाज़ बंद करें")
                : t("Sound off · Turn on", "आवाज़ चालू करें")
            }
            onPress={() => set({ sound: !sound })}
          />
          <AppButton
            bg={c.lilac}
            label={
              deviceVoice
                ? t("Use bundled audio", "ऐप की आवाज़ चुनें")
                : t("Use device speech", "फ़ोन की आवाज़ चुनें")
            }
            onPress={() => set({ deviceVoice: !deviceVoice })}
          />
          <AppButton
            bg="#FFE1E6"
            label={t("Reset learning progress", "प्रगति मिटाएँ")}
            onPress={() => go("confirm")}
          />
        </>
      ) : screen === "confirm" ? (
        <Box bg="#FFE1E6">
          <T bold size={23}>
            {t("Delete all activity and stars?", "सारी प्रगति और तारे मिटाएँ?")}
          </T>
          <T>{t("This cannot be undone.", "इसे वापस नहीं लाया जा सकता।")}</T>
          <AppButton
            label={t("Cancel", "रद्द करें")}
            onPress={() => go("settings")}
          />
          <AppButton
            bg="white"
            label={t("Delete progress", "प्रगति मिटाएँ")}
            onPress={() => {
              go("settings");
              void reset();
            }}
          />
        </Box>
      ) : screen === "about" ? (
        <Box bg={c.lilac}>
          <T bold size={28}>
            Nanviko 1.0
          </T>
          <T>Little Minds, Big Dreams</T>
          <T>
            {t(
              "English and Hindi learning, play and stories for ages 3–8.",
              "3–8 साल के बच्चों के लिए हिन्दी और अंग्रेज़ी में पाठ, खेल और कहानियाँ।",
            )}
          </T>
        </Box>
      ) : (
        <Box bg={pastel[1]}>
          <T>
            {t(
              "No account, ads or analytics are active. Age, language, sound, activity times, scores and stars stay in app storage. Nanviko has no server.",
              "खाता, विज्ञापन या एनालिटिक्स सक्रिय नहीं हैं। उम्र, भाषा, आवाज़, गतिविधि का समय, अंक और तारे ऐप में रहते हैं। नैनविको का कोई सर्वर नहीं है।",
            )}
          </T>
          <T>
            {t(
              "Your device speech service may process lesson words under its own policy. Drawings disappear when you leave the game.",
              "डिवाइस की वाणी सेवा अपनी नीति के अनुसार पाठ के शब्द संसाधित कर सकती है। खेल से बाहर आने पर चित्र मिट जाते हैं।",
            )}
          </T>
          <T>
            {t(
              "Reset progress in Settings to delete activity and stars. Clear app data in Android to remove preferences too.",
              "गतिविधियाँ और तारे मिटाने के लिए सेटिंग में प्रगति मिटाएँ। प्राथमिकताएँ हटाने के लिए Android में ऐप का डेटा मिटाएँ।",
            )}
          </T>
        </Box>
      )}
      {subpage && screen !== "confirm" && (
        <AppButton
          bg={c.lilac}
          label={t("Back", "वापस")}
          onPress={() => go("home")}
        />
      )}
    </Page>
  );
}
