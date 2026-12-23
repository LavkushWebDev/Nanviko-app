import { memo, useCallback } from "react";
import { FlatList, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { topicOf } from "@/utils/content";
import { usePrefs, useText } from "@/store/preferences";
import { ScreenHeader, LessonCard, AppButton, s } from "@/components/ui";
import { pastel } from "@/constants/theme";
import { useProgress } from "@/store/progress";
import { useColumns } from "@/hooks/useColumns";
import type { Item } from "@/types";

const Cell = memo(function Cell({
  item,
  index,
  cols,
}: {
  item: Item;
  index: number;
  cols: number;
}) {
  const completed = useProgress((state) => state.done.has(item.id));
  const lang = usePrefs((state) => state.lang);
  return (
    <View style={{ width: `${100 / cols}%`, padding: 6 }}>
      <LessonCard
        label={(completed ? "✓ " : "") + item[lang]}
        art={item.art}
        bg={pastel[index % 6]}
        onPress={() => router.push("/lesson?id=" + item.id)}
      />
    </View>
  );
});
const keyFor = (item: Item) => item.id;
export default function List() {
  const topic = topicOf(useLocalSearchParams<{ id: string }>().id),
    lang = usePrefs((state) => state.lang),
    t = useText(),
    cols = useColumns();
  const renderItem = useCallback(
    ({ item, index }: { item: Item; index: number }) => (
      <Cell item={item} index={index} cols={cols} />
    ),
    [cols],
  );
  return (
    <SafeAreaView style={s.fill}>
      <FlatList
        key={cols}
        style={{ width: "100%", maxWidth: 960, alignSelf: "center" }}
        contentContainerStyle={{ padding: 10, paddingBottom: 32 }}
        ListHeaderComponent={
          <View style={{ padding: 6, gap: 16, marginBottom: 4 }}>
            <ScreenHeader title={topic[lang]} />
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
        initialNumToRender={5}
        maxToRenderPerBatch={4}
        windowSize={5}
      />
    </SafeAreaView>
  );
}
