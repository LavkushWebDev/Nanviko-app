import { WordArt } from "./WordArt";
import { View } from "react-native";
import Svg, { Circle, Rect, Path, Polygon } from "react-native-svg";
import { Item } from "@/types";
import { T } from "./ui";
import { c } from "@/constants/theme";
const paints = [
  "#E8434B",
  "#2978ED",
  "#239F57",
  "#FFD521",
  "#FF8019",
  "#8547CD",
];
export function LessonArt({ item }: { item: Item }) {
  const { id, art } = item;
  if (id.startsWith("abc") || id.startsWith("hindi"))
    return (
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <T bold size={76} color="#603AB9">
          {id.startsWith("abc") ? item.en[0] : item.hi.split(" • ")[0]}
        </T>
        {art !== item.hi && <WordArt item={item} size={126} />}
      </View>
    );
  if (id.startsWith("numbers")) {
    const n = Number(art);
    return (
      <View accessible accessibilityLabel={art}>
        <T center bold size={56}>
          {art}
        </T>
        <Svg
          width="100%"
          height={Math.ceil(n / 10) * 19 + 8}
          viewBox={"0 0 200 " + Math.ceil(n / 10) * 20}
        >
          {Array.from({ length: n }, (_, i) => (
            <Circle
              key={i}
              cx={10 + (i % 10) * 20}
              cy={10 + Math.floor(i / 10) * 20}
              r={8}
              fill={Math.floor(i / 10) % 2 ? c.pink : c.purple}
            />
          ))}
        </Svg>
      </View>
    );
  }
  if (id.startsWith("colors") || id.startsWith("shapes")) {
    const i = Number(id.slice(-1)),
      paint = paints[i],
      color = id.startsWith("colors");
    return (
      <Svg width="100%" height={190} viewBox="0 0 200 200">
        {color ? (
          <>
            <Path
              d="M100 140 Q88 163 108 180"
              stroke={c.ink}
              strokeWidth="3"
              fill="none"
            />
            <Polygon points="100,130 90,147 110,147" fill={paint} />
            <Circle cx={100} cy={77} r={60} fill={paint} />
            <Path
              d="M61 64 Q65 47 81 41"
              stroke="white"
              strokeWidth={10}
              strokeLinecap="round"
              fill="none"
            />
          </>
        ) : (
          [
            <Circle cx={100} cy={100} r={76} fill="#2978ED" />,
            <Rect x={30} y={30} width={140} height={140} fill="#2978ED" />,
            <Polygon points="100,22 15,170 185,170" fill="#E8434B" />,
            <Polygon points="100,10 165,100 100,190 35,100" fill="#2978ED" />,
            <Polygon
              points="100,8 125,70 194,73 141,117 158,184 100,146 42,184 59,117 6,73 75,70"
              fill={c.sun}
            />,
            <Path
              d="M100 178 C-70 63 61 -18 100 55 C139 -18 270 63 100 178"
              fill="#E8434B"
            />,
          ][i]
        )}
      </Svg>
    );
  }
  return <WordArt item={item} size={184} />;
}
