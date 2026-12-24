import Svg, {
  Circle,
  Ellipse,
  Path,
  G,
  Rect,
  Text as Label,
} from "react-native-svg";
import { CategoryArt } from "./CategoryArt";
import { Picture } from "./Picture";
import { Item } from "@/types";
import { View } from "react-native";

const ink = "#342848",
  pink = "#FF7693",
  gold = "#FFC83E",
  orange = "#FF913A",
  green = "#1AB28E",
  blue = "#4099ED",
  violet = "#8453DA",
  cream = "#FFF6D9";
const animals: Record<string, string> = {
  "🐈": orange,
  "🐱": orange,
  "🐕": "#D99054",
  "🐶": "#D99054",
  "🐘": "#9DA6E5",
  "🐅": orange,
  "🐯": orange,
  "🐇": "#FFF9F6",
  "🐰": "#FFF9F6",
  "🦓": "white",
  "🐄": "white",
  "🐻": "#B27856",
  "🐵": "#AC6540",
  "🦊": "#F87B32",
  "🐐": cream,
};
function Face({ art }: { art: string }) {
  const fill = animals[art],
    cat = "🐈🐱🦊".includes(art),
    dog = "🐕🐶".includes(art),
    bunny = "🐇🐰".includes(art),
    tiger = "🐅🐯".includes(art),
    elephant = art === "🐘";
  const striped = tiger || art === "🦓";
  return (
    <G transform={bunny ? "translate(8 15) scale(.84)" : "translate(0 0)"}>
      {[-1, 1].map((sign) => (
        <G key={sign} transform={`translate(50 0) scale(${sign} 1)`}>
          {cat ? (
            <Path d="M8 24L34 8L31 42" fill={fill} />
          ) : dog ? (
            <Ellipse
              cx="33"
              cy="45"
              rx="13"
              ry="28"
              fill="#90472D"
              transform="rotate(-19 33 45)"
            />
          ) : (
            <>
              <Ellipse
                cx={elephant ? 31 : bunny ? 14 : 25}
                cy={bunny ? 14 : elephant ? 47 : 28}
                rx={elephant ? 17 : bunny ? 11 : 13}
                ry={bunny ? 29 : elephant ? 28 : 16}
                fill={fill}
              />
              <Ellipse
                cx={elephant ? 34 : bunny ? 14 : 25}
                cy={bunny ? 12 : elephant ? 47 : 28}
                rx={bunny ? 5 : 9}
                ry={bunny ? 19 : elephant ? 18 : 10}
                fill="#FFB9B7"
              />
            </>
          )}
          {art === "🐄" && (
            <Path d="M10 21 Q30 23 20 4 Q15 15 10 12Z" fill={gold} />
          )}
        </G>
      ))}
      <Rect x="18" y="17" width="64" height="62" rx="29" fill={fill} />
      {striped && (
        <Path
          d="M32 21L40 33L41 18L47 17L50 36L56 17L64 19L62 32L70 24M18 49L33 55L19 58M82 49L67 55L81 58"
          fill={ink}
        />
      )}
      {art === "🐄" && (
        <Ellipse cx="37" cy="39" rx="14" ry="17" fill="#705A72" />
      )}
      {[36, 64].map((x) => (
        <G key={x}>
          <Circle cx={x} cy="45" r="6" fill={ink} />
          <Circle cx={x + 2} cy="43" r="2" fill="white" />
        </G>
      ))}
      {elephant ? (
        <Path
          d="M50 55V73Q51 88 71 79"
          stroke="#828BD2"
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
        />
      ) : (
        <>
          <Ellipse
            cx="50"
            cy="63"
            rx="19"
            ry="13"
            fill={art === "🐄" ? "#FFC2B5" : cream}
          />
          <Path d="M43 55Q50 52 57 55Q50 70 43 55Z" fill={bunny ? pink : ink} />
          <Path
            d="M42 66Q50 74 58 66"
            fill="none"
            stroke={ink}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}
    </G>
  );
}
function drawing(art: string) {
  if (animals[art]) return <Face art={art} />;
  switch (art) {
    case "⚽":
      return (
        <>
          <Circle
            cx="50"
            cy="46"
            r="37"
            fill="white"
            stroke={ink}
            strokeWidth="3"
          />
          <Path
            d="M50 32L64 43L58 58H42L36 43Z M40 11L50 22L60 11 M14 40L28 36L23 23M86 40L72 36L77 23M23 70L39 66L38 81M77 70L61 66L62 81"
            fill={ink}
          />
          <Path
            d="M50 32V20M36 43L26 35M64 43L74 35M42 58L35 69M58 58L65 69"
            stroke={ink}
            strokeWidth="2"
          />
        </>
      );
    case "🐟":
      return (
        <>
          <Path d="M64 48L93 26Q85 47 93 69Z M34 28Q49 2 62 30" fill={orange} />
          <Ellipse cx="44" cy="48" rx="34" ry="24" fill={blue} />
          <Path d="M40 46Q68 37 55 59Q49 63 40 46" fill="#94E6F8" />
          <Circle cx="26" cy="44" r="6" fill={ink} />
          <Circle cx="24" cy="42" r="2" fill="white" />
          <Circle cx="15" cy="19" r="6" fill="#8CDDF8" />
        </>
      );
    case "🍇":
      return (
        <>
          <Path
            d="M50 26Q56 4 76 7Q71 24 50 26L40 9"
            stroke={green}
            strokeWidth="5"
            fill={green}
          />
          {[
            [50, 75],
            [39, 58],
            [61, 58],
            [28, 42],
            [50, 42],
            [72, 42],
            [39, 28],
            [61, 28],
          ].map(([x, y]) => (
            <G key={x + "-" + y}>
              <Circle
                cx={x}
                cy={y}
                r="12"
                fill={violet}
                stroke="#6638B0"
                strokeWidth="2"
              />
              <Circle cx={x - 4} cy={y - 4} r="3" fill="#D9B5FF" />
            </G>
          ))}
        </>
      );
    case "🏠":
      return (
        <>
          <Rect x="20" y="36" width="60" height="45" rx="5" fill={gold} />
          <Path d="M6 42L50 6L94 42Z" fill="#F3556B" />
          <Rect
            x="32"
            y="51"
            width="17"
            height="18"
            rx="2"
            fill={blue}
            stroke="white"
            strokeWidth="3"
          />
          <Rect x="56" y="51" width="16" height="30" rx="3" fill="#B76245" />
        </>
      );
    case "🍦":
      return (
        <>
          <Path d="M28 37H72L50 90Z" fill="#EB9946" />
          <Path d="M41 54L55 68M58 54L45 68" stroke={gold} strokeWidth="4" />
          <Circle cx="50" cy="29" r="24" fill={pink} />
          <Rect x="22" y="34" width="56" height="13" rx="6" fill="#FFACC6" />
          <Path
            d="M37 24Q39 16 46 16"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </>
      );
    case "🧃":
      return (
        <>
          <Path
            d="M52 38L65 10L80 8"
            stroke={green}
            fill="none"
            strokeWidth="6"
          />
          <Rect x="23" y="24" width="54" height="60" rx="7" fill={gold} />
          <Circle
            cx="50"
            cy="54"
            r="17"
            fill={orange}
            stroke="white"
            strokeWidth="4"
          />
          <Path d="M32 72H68M32 34H68" stroke={green} strokeWidth="5" />
        </>
      );
    case "🪁":
      return (
        <>
          <Path
            d="M48 53C50 86 80 58 72 90"
            stroke={ink}
            strokeWidth="3"
            fill="none"
          />
          <Path d="M50 4L82 31L50 68L18 31Z" fill={pink} />
          <Path d="M50 4V31H18M82 31H50V68" fill={violet} />
          <Path d="M18 31H82M50 4V68" stroke={gold} strokeWidth="3" />
        </>
      );
    case "🥭":
    case "🍊":
      return (
        <>
          <Path
            d={
              art === "🥭"
                ? "M72 23C99 54 49 96 20 77C2 66 31 57 29 37Q35 2 72 23"
                : "M50 18A33 33 0 1 1 49 18Z"
            }
            fill={art === "🥭" ? gold : orange}
          />
          <Path d="M53 20Q28 21 24 3Q42 0 53 20" fill={green} />
          <Path
            d="M39 37Q42 30 51 30"
            stroke={cream}
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
        </>
      );
    case "🪺":
      return (
        <>
          <Ellipse cx="50" cy="53" rx="42" ry="21" fill="#95522F" />
          {[30, 51, 72].map((x) => (
            <Ellipse
              key={x}
              cx={x}
              cy="40"
              rx="11"
              ry="17"
              fill="#AAEFFF"
              stroke="white"
              strokeWidth="2"
            />
          ))}
          <Path d="M7 50Q50 69 93 50Q84 92 39 81Q16 77 7 50" fill="#C77A3F" />
          <Path d="M19 60L57 77M36 76L81 60" stroke={gold} strokeWidth="4" />
        </>
      );
    case "👸":
      return (
        <>
          <Rect x="15" y="18" width="70" height="67" rx="27" fill="#743C36" />
          <Circle cx="50" cy="52" r="27" fill="#F8BF95" />
          <Path d="M30 32L22 6L40 17L50 2L62 17L78 6L70 32Z" fill={gold} />
          <Circle cx="50" cy="21" r="5" fill={pink} />
          <Path
            d="M39 46v6M61 46v6M42 62Q50 69 58 62"
            stroke={ink}
            strokeLinecap="round"
            strokeWidth="4"
            fill="none"
          />
        </>
      );
    case "☀️":
    case "🌞":
      return (
        <>
          {Array.from({ length: 10 }, (_, i) => (
            <Path
              key={i}
              transform={`rotate(${i * 36} 50 46)`}
              d="M50 4V12"
              stroke={orange}
              strokeWidth="6"
              strokeLinecap="round"
            />
          ))}
          <Circle cx="50" cy="46" r="27" fill={gold} />
          <Path
            d="M39 40V45M61 40V45M42 54Q50 62 58 54"
            fill="none"
            stroke={ink}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </>
      );
    case "☂️":
      return (
        <>
          <Path
            d="M50 9V73Q50 91 34 79"
            stroke={ink}
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
          />
          <Path
            d="M5 52Q12 13 50 13Q88 13 95 52Q80 40 66 52Q50 40 34 52Q20 40 5 52"
            fill={pink}
          />
          <Path d="M34 52Q34 21 50 13Q66 21 66 52Q50 40 34 52" fill={violet} />
        </>
      );
    case "🎻":
      return (
        <G transform="rotate(29 50 50)">
          <Path
            d="M50 33C17 18 51 48 28 59C7 94 92 94 72 59C49 45 81 21 50 33"
            fill="#B76331"
          />
          <Rect x="46" y="6" width="8" height="54" rx="3" fill={ink} />
          <Path d="M50 8V76M34 58H66" stroke={cream} strokeWidth="2" />
          <Path d="M13 36L93 67" stroke={ink} strokeWidth="4" />
        </G>
      );
    case "⌚":
      return (
        <>
          <Rect x="34" y="3" width="32" height="85" rx="9" fill={violet} />
          <Circle
            cx="50"
            cy="46"
            r="26"
            fill="white"
            stroke={ink}
            strokeWidth="6"
          />
          <Path
            d="M50 28V46L64 52"
            fill="none"
            stroke={pink}
            strokeWidth="5"
            strokeLinecap="round"
          />
        </>
      );
    case "🩻":
      return (
        <>
          <Rect x="15" y="7" width="70" height="78" rx="9" fill="#263963" />
          <Path
            d="M50 17V73M26 27Q50 17 74 27M26 39Q50 29 74 39M26 51Q50 41 74 51M31 63Q50 53 69 63"
            fill="none"
            stroke="#BBEFFD"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </>
      );
    case "🧶":
      return (
        <>
          <Circle cx="43" cy="43" r="33" fill={pink} />
          <Path
            d="M14 36Q48 40 66 66M17 48Q40 48 55 73M27 35Q29 20 46 10M40 40Q42 23 61 16M51 47Q60 28 71 26M46 76Q93 88 85 55"
            fill="none"
            stroke="#B53D81"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </>
      );
  }
}
export function WordArt({ item, size }: { item: Item; size: number }) {
  const category: Record<string, string> = {
    "🍎": "fruits",
    "🦜": "birds",
    "🦁": "animals",
    "🚗": "travel",
    "🥕": "veg",
    "🌍": "gk",
  };
  const key = category[item.art];
  if (item.id === "hindi0")
    return (
      <Svg width={size} height={size} viewBox="0 0 100 96">
        <Path d="M39 28L32 6L46 14L51 3L57 15L70 7L60 29" fill="#BC3656" />
        <Circle cx="50" cy="53" r="35" fill="#E3475D" />
        <Circle cx="61" cy="53" r="22" fill={cream} />
        {[
          [60, 41],
          [50, 48],
          [61, 53],
          [72, 48],
          [54, 62],
          [67, 63],
        ].map(([x, y]) => (
          <Circle key={x} cx={x} cy={y} r="5" fill="#A42046" />
        ))}
      </Svg>
    );
  if (key) return <CategoryArt id={key} size={size} />;
  const art = drawing(item.art);
  if (art)
    return (
      <Svg width={size} height={size} viewBox="0 0 100 96">
        <Ellipse cx="50" cy="90" rx="32" ry="4" fill={ink} opacity=".09" />
        {art}
      </Svg>
    );
  if (/^(days|months)/.test(item.id))
    return (
      <Svg width={size} height={size} viewBox="0 0 100 96">
        <Rect x="9" y="14" width="82" height="72" rx="12" fill="white" />
        <Rect
          x="9"
          y="12"
          width="82"
          height="22"
          rx="9"
          fill={item.id.startsWith("days") ? violet : pink}
        />
        <Path
          d="M29 6V21M71 6V21"
          stroke={ink}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <Label
          x="50"
          y="72"
          fontSize="34"
          fill={ink}
          textAnchor="middle"
          fontWeight="bold"
        >
          {item.art.split(" ")[1]}
        </Label>
      </Svg>
    );
  return (
    <View
      style={{
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        style={{ position: "absolute" }}
      >
        <Path
          d="M14 69Q-1 30 24 19Q41 1 70 16Q102 21 88 56Q100 87 56 89Q19 95 14 69"
          fill="white"
          opacity=".6"
        />
        <Path
          d="M10 25l3-8 3 8 7 3-7 3-3 8-3-8-7-3ZM83 65l3-9 3 9 7 3-7 3-3 8-3-8-7-3Z"
          fill={gold}
        />
      </Svg>
      <Picture art={item.art} size={size * 0.74} />
    </View>
  );
}
