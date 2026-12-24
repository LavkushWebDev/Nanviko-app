import Svg, {
  Path,
  Ellipse,
  Rect,
  Circle,
  G,
  Text as Label,
} from "react-native-svg";
const purple = "#8051DF",
  sun = "#FFBC36",
  red = "#F25379",
  teal = "#19BCA2",
  blue = "#449AF5",
  ink = "#413367";
export function CategoryArt({ id, size = 84 }: { id: string; size?: number }) {
  const letters: Record<string, string[]> = {
    abc: ["A", "B", "C"],
    hindi: ["अ", "आ"],
    numbers: ["1", "2", "3"],
    math: ["+", "−", "="],
  };
  const tiles = letters[id];
  function picture() {
    if (tiles)
      return tiles.map((letter, i) => {
        const x = 50 + (i - (tiles.length - 1) / 2) * 29;
        return (
          <G
            key={letter}
            transform={`translate(${x} ${i === 1 ? 35 : 44}) rotate(${i === 0 ? -13 : i === 1 ? 3 : 14})`}
          >
            <Rect
              x={-16}
              y={-21}
              width={35}
              height={44}
              rx={9}
              fill={ink}
              opacity=".2"
            />
            <Rect
              x={-17}
              y={-24}
              width={35}
              height={43}
              rx={9}
              fill={[purple, teal, red][i]}
              stroke="white"
              strokeWidth="2"
            />
            <Label
              x="0"
              y="6"
              fontSize={id === "hindi" ? 21 : 26}
              fontWeight="bold"
              fill="white"
              textAnchor="middle"
            >
              {letter}
            </Label>
          </G>
        );
      });
    switch (id) {
      case "animals":
        return (
          <>
            {Array.from({ length: 10 }, (_, i) => (
              <Circle
                key={i}
                cx={50 + Math.sin(i * 0.628) * 26}
                cy={38 + Math.cos(i * 0.628) * 24}
                r="14"
                fill="#F78537"
              />
            ))}
            <Circle cx="50" cy="38" r="27" fill={sun} />
            <Ellipse cx="50" cy="49" rx="16" ry="11" fill="#FFF3D1" />
            <Path d="M44 43Q50 39 56 43L50 50Z" fill={ink} />
            <Circle cx="38" cy="34" r="3.6" fill={ink} />
            <Circle cx="62" cy="34" r="3.6" fill={ink} />
          </>
        );
      case "fruits":
        return (
          <>
            <Path
              d="M50 27Q45 11 40 11"
              fill="none"
              stroke="#82432A"
              strokeWidth="6"
            />
            <Path d="M49 21Q51 2 78 6Q69 26 49 21" fill={teal} />
            <Path
              d="M50 26C4 3 5 80 40 74Q50 70 59 74C93 80 97 5 50 26"
              fill="#F84D61"
            />
            <Path
              d="M27 42Q28 33 37 33"
              fill="none"
              stroke="#FFBABA"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </>
        );
      case "birds":
        return (
          <>
            <Path
              d="M8 45L24 43Q26 4 59 9Q78 13 77 39L93 40Q77 48 77 53Q46 94 8 45"
              fill={blue}
            />
            <Path d="M16 37Q39 78 57 39Z" fill="#9CEFFF" />
            <Path d="M73 25L94 33L74 39Z" fill={sun} />
            <Circle cx="61" cy="26" r="6" fill={ink} />
          </>
        );
      case "veg":
        return (
          <>
            <Path
              d="M58 30Q37 -4 61 6L67 21Q81 -7 86 12L75 24Q106 22 89 35L68 40"
              fill={teal}
            />
            <Path
              d="M16 68Q41 6 64 28Q92 52 21 74Q12 77 16 68"
              fill="#FF8D35"
            />
            <Path d="M31 40l12 9M21 56l9 7" stroke="#F56A17" strokeWidth="4" />
          </>
        );
      case "colors":
        return (
          <>
            <Path
              d="M57 71C-2 75 2 8 54 7C92 5 108 57 74 48Q53 45 63 61Q67 70 57 71"
              fill="white"
            />
            {[red, sun, teal, blue, purple].map((fill, i) => (
              <Circle
                key={i}
                cx={[29, 25, 41, 61, 78][i]}
                cy={[52, 32, 20, 20, 33][i]}
                r="8"
                fill={fill}
              />
            ))}
          </>
        );
      case "shapes":
        return (
          <>
            <Rect x="8" y="31" width="39" height="38" rx="8" fill={purple} />
            <Path d="M49 4L76 48H22Z" fill={sun} />
            <Circle cx="70" cy="51" r="21" fill={teal} />
          </>
        );
      case "travel":
        return (
          <>
            <Path
              d="M8 55V41Q8 34 23 33L34 14H67L79 34Q94 35 94 53V60H8"
              fill={red}
            />
            <Path d="M32 34L40 20H62L71 34Z" fill="#BEEFFF" />
            {[27, 74].map((x) => (
              <G key={x}>
                <Circle cx={x} cy="59" r="12" fill={ink} />
                <Circle cx={x} cy="59" r="5" fill="white" />
              </G>
            ))}
          </>
        );
      case "body":
        return (
          <>
            <Path d="M50 73C-29 24 30-12 50 23C72-12 127 25 50 73" fill={red} />
            <Path
              d="M22 39H38L45 25L54 54L62 39H78"
              stroke="white"
              strokeWidth="5"
              fill="none"
            />
          </>
        );
      case "days":
      case "months":
        return (
          <>
            <Rect x="14" y="12" width="72" height="61" rx="12" fill="white" />
            <Rect
              x="14"
              y="12"
              width="72"
              height="20"
              rx="8"
              fill={id === "days" ? purple : red}
            />
            <Path
              d="M32 8V21M68 8V21"
              stroke={ink}
              strokeWidth="7"
              strokeLinecap="round"
            />
            <Label
              x="50"
              y="63"
              textAnchor="middle"
              fill={ink}
              fontSize="30"
              fontWeight="bold"
            >
              {id === "days" ? 7 : 12}
            </Label>
          </>
        );
      case "seasons":
        return (
          <>
            <Circle cx="37" cy="32" r="27" fill={sun} />
            <Path
              d="M22 65C0 45 30 36 37 41C44 13 83 21 80 44Q105 57 84 66Z"
              fill="white"
            />
            <Path
              d="M42 69l-4 7M57 69l-4 7M72 69l-4 7"
              stroke={blue}
              strokeWidth="5"
            />
          </>
        );
      default:
        return (
          <>
            <Circle cx="50" cy="39" r="36" fill={blue} />
            <Path
              d="M20 20Q40 0 61 6L49 20L37 23L30 33L41 43L52 48L41 70Q28 61 32 45L18 36Z M76 15Q96 38 75 63L67 42L54 40L61 25Z"
              fill="#60E9A7"
            />
          </>
        );
    }
  }
  return (
    <Svg width={size} height={size * 0.8} viewBox="0 0 100 80">
      <Ellipse cx="50" cy="73" rx="32" ry="4" opacity=".11" fill={ink} />
      {picture()}
    </Svg>
  );
}
