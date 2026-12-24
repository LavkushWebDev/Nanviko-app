import { AnimatedMascot } from "@/components/mascot/AnimatedMascot";
import { MascotSpeechBubble } from "@/components/mascot/MascotSpeechBubble";
import { topicMessage } from "@/constants/voiceMessages";
import { useVoiceGuidance } from "@/hooks/useVoiceGuidance";
import { useColumns } from "@/hooks/useColumns";
import { memo, useCallback } from "react";
import { FlatList, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { Check } from "lucide-react-native";
import { topicOf } from "@/utils/content";
import { usePrefs, useText } from "@/store/preferences";
import { ScreenHeader, AppButton, T, s } from "@/components/ui";
import { Picture } from "@/components/Picture";
import {
  GradientFill,
  HomeBackdrop,
  TOPIC_THEMES,
} from "@/components/GlossySurface";
import { useProgress } from "@/store/progress";
import type { Item } from "@/types";

const Cell = memo(function Cell({
  item,
  index,
}: {
  item: Item;
  index: number;
}) {
  const completed = useProgress((state) => state.done.has(item.id));
  const lang = usePrefs((state) => state.lang);
  const theme = TOPIC_THEMES[index % TOPIC_THEMES.length];

  return (
    <View style={[styles.cell, { width: `${100 / useColumns()}%` }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={(completed ? "✓ " : "") + item[lang]}
        onPress={() => router.push("/lesson?id=" + item.id)}
        style={({ pressed }) => [
          styles.card,
          {
            borderColor: theme.border,
            borderBottomColor: theme.bottom,
            shadowColor: theme.shadow,
          },
          pressed && styles.pressed,
        ]}
      >
        <GradientFill
          id={`topicItemGrad_${item.id}`}
          colors={theme.bg}
          radius={22}
        />
        <View style={styles.cardGloss} pointerEvents="none" />
        {completed && (
          <View style={styles.checkBadge}>
            <Check color="#FFFFFF" size={14} strokeWidth={3.2} />
          </View>
        )}
        <View style={styles.artWrap}>
          <Picture art={item.art} size={82} animate />
        </View>
        <View style={styles.labelWrap}>
          <T center bold size={18} color="#362A4C">
            {item[lang]}
          </T>
        </View>
      </Pressable>
    </View>
  );
});

const keyFor = (item: Item) => item.id;

export default function List() {
  const topic = topicOf(useLocalSearchParams<{ id: string }>().id),
    lang = usePrefs((state) => state.lang),
    t = useText();
  const cols = useColumns();
  const intro = topicMessage(topic)[lang],
    say = useVoiceGuidance(intro, { key: topic.id });

  const renderItem = useCallback(
    ({ item, index }: { item: Item; index: number }) => (
      <Cell item={item} index={index} />
    ),
    [],
  );

  return (
    <SafeAreaView style={s.fill}>
      <HomeBackdrop />
      <FlatList
        key={cols}
        style={styles.list}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <ScreenHeader title={topic[lang]} />
            <View style={s.row}>
              <AnimatedMascot expression="encouraging" size={90} />
              <MascotSpeechBubble text={intro} replay={() => say(intro)} />
            </View>
            <AppButton
              label={t("Take a quiz", "क्विज़ खेलें")}
              onPress={() => router.push("/quiz?id=" + topic.id)}
            />
          </View>
        }
        data={topic.items}
        numColumns={cols}
        keyExtractor={keyFor}
        renderItem={renderItem}
        initialNumToRender={8}
        maxToRenderPerBatch={6}
        windowSize={7}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  list: {
    width: "100%",
    maxWidth: 960,
    alignSelf: "center",
  },
  content: {
    padding: 10,
    paddingBottom: 32,
  },
  header: {
    padding: 6,
    gap: 14,
    marginBottom: 6,
  },
  cell: {
    width: "50%",
    padding: 6,
  },
  card: {
    width: "100%",
    minHeight: 158,
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderWidth: 2,
    borderBottomWidth: 4,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.26,
    shadowRadius: 10,
    elevation: 5,
  },
  cardGloss: {
    position: "absolute",
    top: 3,
    left: 14,
    right: 14,
    height: 14,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.44)",
  },
  checkBadge: {
    position: "absolute",
    top: 9,
    right: 9,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#20BFA9",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    zIndex: 4,
  },
  artWrap: {
    zIndex: 2,
  },
  labelWrap: {
    zIndex: 2,
    alignItems: "center",
  },
  pressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9,
  },
});
