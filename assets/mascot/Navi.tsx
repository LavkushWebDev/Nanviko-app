import { useId } from "react";
import Svg, {
  Path,
  Ellipse,
  Circle,
  Defs,
  LinearGradient,
  Stop,
  G,
} from "react-native-svg";
import { View } from "react-native";
import Animated from "react-native-reanimated";
import type { ViewStyle } from "react-native";

const deep = "#5732A9",
  ink = "#302044",
  mint = "#64E9C6",
  gold = "#FFCE47",
  belly = "#BDFAE5";
export type MascotExpression =
  | "idle"
  | "waving"
  | "speaking"
  | "happy"
  | "thinking"
  | "listening"
  | "encouraging"
  | "jumping"
  | "celebrating"
  | "sleeping";
type Rig = Partial<Record<"head" | "arm" | "eyes" | "mouth", ViewStyle>>;

export function Navi({
  size,
  mood,
  rig = {},
}: {
  size: number;
  mood: MascotExpression;
  rig?: Rig;
}) {
  const id = "navi" + useId().replace(/[^a-z0-9]/gi, "");
  const sleep = mood === "sleeping",
    think = mood === "thinking",
    joy = ["happy", "celebrating", "jumping"].includes(mood);
  const up = joy || mood === "waving" || mood === "listening";
  const layer: ViewStyle = { position: "absolute", width: size, height: size };
  const canvas = { width: size, height: size, viewBox: "0 0 200 200" };
  const line = {
    stroke: deep,
    strokeWidth: 3.2,
    strokeLinejoin: "round" as const,
  };
  return (
    <View
      style={{ width: size, height: size }}
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      <Svg {...canvas}>
        <Ellipse
          cx="102"
          cy="184"
          rx="72"
          ry="7"
          fill="#563592"
          opacity=".14"
        />
        <Path
          d="M127 134 Q150 157 171 134 Q177 128 179 138 Q181 147 191 152 Q171 182 121 174"
          fill="#9161E6"
          {...line}
        />
        <Path
          d="M139 143 Q144 126 152 131 L163 141 Q169 124 178 128 L182 141 Q161 157 139 143"
          fill={mint}
          {...line}
        />
        <Path
          d="M60 120 Q47 129 39 145 C31 162 50 169 62 151 L74 139"
          fill="#9A6CF1"
          {...line}
        />
        <Path
          d="M70 100 C61 117 41 154 63 171 Q99 195 136 169 C153 152 130 112 120 103Z"
          fill="#9563E7"
          {...line}
        />
        <Ellipse cx="99" cy="151" rx="29" ry="25" fill={belly} />
        <Path
          d="M82 154Q99 159 116 154M87 165Q99 168 111 165"
          fill="none"
          stroke="#7BDFC5"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {[72, 125].map((x) => (
          <G key={x}>
            <Path
              d={`M${x - 19} 170c3-14 30-17 36 1q6 15-13 15h-13q-16 0-10-16Z`}
              fill="#AD83FF"
              {...line}
            />
            {[x - 9, x + 1].map((t) => (
              <Ellipse key={t} cx={t} cy={180} rx={4} ry={3.8} fill={belly} />
            ))}
          </G>
        ))}
      </Svg>
      <Animated.View style={[layer, { transformOrigin: "66% 64%" }, rig.arm]}>
        <Svg {...canvas}>
          <Path
            d={
              up
                ? "M125 121 Q142 130 154 108 C152 94 160 93 163 101 Q171 89 175 104 Q186 102 182 116 Q168 149 132 146"
                : "M124 117Q138 116 150 145C156 160 139 166 130 151L117 138"
            }
            {...line}
            fill="#A977F7"
          />
          {up && <Ellipse cx="166" cy="114" rx="7" ry="6" fill="#DCC3FF" />}
        </Svg>
      </Animated.View>
      <Animated.View style={[layer, { transformOrigin: "50% 58%" }, rig.head]}>
        <Svg {...canvas}>
          <Defs>
            <LinearGradient id={id} x1="0" x2=".2" y1="0" y2="1">
              <Stop offset="0" stopColor="#C296FF" />
              <Stop offset=".6" stopColor="#A470F5" />
              <Stop offset="1" stopColor="#834BDA" />
            </LinearGradient>
          </Defs>
          <Path
            d="M60 39 Q42 8 74 18 L88 25 Q95 -6 110 13 L120 29 Q146 10 144 32 L138 49"
            fill={mint}
            {...line}
          />
          <Path
            d="M30 81 C30 43 56 25 97 25 C141 25 163 48 162 85 Q171 131 99 135 Q21 134 30 81Z"
            fill={`url(#${id})`}
            {...line}
          />
          <Path
            d="M46 59 Q54 42 74 39"
            fill="none"
            stroke="#DEC2FF"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <Path
            d="M96 33 L101 42 L111 43 L104 51 L105 60 L96 55 L87 60 L89 50 L82 43 L92 42Z"
            fill={gold}
            stroke="#FFF1B1"
            strokeWidth="2"
          />
          <Ellipse cx="96" cy="110" rx="49" ry="22" fill={belly} />
          {[89, 103].map((x) => (
            <Ellipse key={x} cx={x} cy="99" rx="2.6" ry="3.3" fill="#388C81" />
          ))}
          {[48, 144].map((x) => (
            <Ellipse key={x} cx={x} cy="99" rx="11" ry="6.3" fill="#FF94AD" />
          ))}
          {think && (
            <Path
              d="M116 53q12-9 21 2"
              fill="none"
              stroke={ink}
              strokeWidth="3"
              strokeLinecap="round"
            />
          )}
        </Svg>
        <Animated.View
          style={[layer, { transformOrigin: "50% 39%" }, rig.eyes]}
        >
          <Svg {...canvas}>
            {[66, 126].map((x) => (
              <G key={x}>
                {sleep || mood === "happy" ? (
                  <Path
                    d={`M${x - 12} 79q12 ${sleep ? 13 : -19} 24 0`}
                    fill="none"
                    stroke={ink}
                    strokeLinecap="round"
                    strokeWidth="5"
                  />
                ) : (
                  <>
                    <Ellipse cx={x} cy="77" rx="17" ry="20" fill="white" />
                    <Ellipse
                      cx={x + (think ? 5 : x < 90 ? 2 : -2)}
                      cy={think ? 73 : 78}
                      rx="12"
                      ry="15"
                      fill={ink}
                    />
                    <Circle cx={x - 3} cy="71" r="5" fill="white" />
                    <Circle cx={x + 6} cy="82" r="2.4" fill="#D3BCFF" />
                  </>
                )}
              </G>
            ))}
          </Svg>
        </Animated.View>
        <Animated.View
          style={[layer, { transformOrigin: "48% 55%" }, rig.mouth]}
        >
          <Svg {...canvas}>
            {think || sleep ? (
              <Ellipse cx="96" cy="114" rx="5" ry="4" fill={ink} />
            ) : (
              <>
                <Path
                  d="M78 109 Q96 114 114 109 C110 132 82 132 78 109Z"
                  fill={ink}
                />
                <Path
                  d="M85 121 Q95 114 107 121 Q97 131 85 121"
                  fill="#FF8399"
                />
                <Path d="M82 111l4 7 5-6M102 112l5 6 4-7" fill="white" />
              </>
            )}
          </Svg>
        </Animated.View>
      </Animated.View>
      {think && (
        <Svg {...canvas} style={layer}>
          <Circle cx={169} cy={45} r={5} fill={gold} />
          <Circle cx={180} cy={28} r={9} fill={gold} />
        </Svg>
      )}
    </View>
  );
}
