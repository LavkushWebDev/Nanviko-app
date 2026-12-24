import { useId } from "react";
import { useReducedMotion } from "react-native-reanimated";
import type { clips } from "@/data/sunny";
import { AnimatedMascot } from "./mascot/AnimatedMascot";

// The browser version draws Sunny directly so the first reward also works
// when the preview server is offline. Android uses the embedded Rive file.
export default function Sunny({
  size,
  clip = "sunny",
}: {
  size: number;
  clip?: keyof typeof clips;
}) {
  const reduced = useReducedMotion(),
    id = "sunny" + useId().replace(/[^a-z0-9]/gi, "");
  if (clip !== "sunny")
    return (
      <AnimatedMascot
        size={size}
        expression={
          clip === "cheer"
            ? "celebrating"
            : clip === "hint"
              ? "thinking"
              : "waving"
        }
      />
    );
  const path =
    "M112 38Q120 21 128 38L146 72L184 78Q202 80 189 94L161 121L168 159Q171 175 156 168L120 150L84 168Q69 175 72 159L79 121L51 94Q38 80 56 78L94 72Z";
  return (
    <svg
      width={size}
      height={(size * 5) / 6}
      viewBox="0 0 240 200"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block", pointerEvents: "none" }}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#FFE76A" />
          <stop offset="1" stopColor="#FFCD31" />
        </linearGradient>
      </defs>
      <g>
        {!reduced && (
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 -19;0 8;0 -5;0 0"
            keyTimes="0;0.29;0.56;0.78;1"
            dur="0.84s"
            fill="freeze"
          />
        )}
        <g>
          {!reduced && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="-6 120 105;11 120 105;-6 120 105;3 120 105;0 120 105"
              dur="0.82s"
              fill="freeze"
            />
          )}
          <path
            d={path}
            fill="#F69A16"
            stroke="#F69A16"
            strokeWidth="7"
            transform="translate(0 4)"
          />
          <path d={path} fill={`url(#${id})`} />
          <path
            d="M111 53L117 42"
            stroke="#FFF9CE"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {[-1, 1].map((sign) => (
            <g key={sign}>
              <ellipse
                cx={120 + sign * 30}
                cy="112"
                rx="8"
                ry="5"
                fill="#FF896F"
              />
              <ellipse
                cx={120 + sign * 20}
                cy="100"
                rx="5"
                ry="7"
                fill="#3C254C"
              />
              <circle cx={119 + sign * 20} cy="97" r="2" fill="white" />
            </g>
          ))}
          <path
            d="M111 113Q120 126 129 113"
            fill="none"
            stroke="#55294F"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      </g>
      {!reduced &&
        Array.from({ length: 14 }, (_, i) => {
          const angle = (i * Math.PI) / 7,
            x = Math.cos(angle) * 111,
            y = Math.sin(angle) * 84;
          return (
            <g key={i} opacity="0">
              <animateTransform
                attributeName="transform"
                type="translate"
                values={`120 105;${120 + x * 0.82} ${91 + y * 0.87};${120 + x} ${125 + y}`}
                begin={`${0.08 + (i % 4) * 0.035}s`}
                dur="0.84s"
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                keyTimes="0;0.16;0.64;1"
                begin={`${0.08 + (i % 4) * 0.035}s`}
                dur="0.84s"
              />
              <rect
                x="-3.5"
                y="-5"
                rx="3.5"
                width="7"
                height={i % 2 ? 14 : 7}
                fill={
                  ["#7955D9", "#20BFA9", "#F576A5", "#FFB703", "#38AEED"][i % 5]
                }
                transform={`rotate(${i * 73})`}
              />
            </g>
          );
        })}
    </svg>
  );
}
