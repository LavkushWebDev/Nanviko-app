import { View } from "react-native";
import { AnimatedCategoryCard } from "./AnimatedCategoryCard";
import { topics } from "@/utils/content";
export function CategoryGrid({ featured = false }: { featured?: boolean }) {
  return (
    <View
      style={{ flexDirection: "row", flexWrap: "wrap", marginHorizontal: -6 }}
    >
      {(featured ? topics.slice(0, 4) : topics).map((topic, index) => (
        <AnimatedCategoryCard key={topic.id} topic={topic} index={index} />
      ))}
    </View>
  );
}
