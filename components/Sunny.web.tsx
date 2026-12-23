import { clips } from "@/data/sunny";
import { Image } from "react-native";
import { useEffect, useRef, useState } from "react";
import { Rive, RuntimeLoader } from "@rive-app/canvas";
import { Picture } from "./Picture";

RuntimeLoader.setWasmUrl("/rive.wasm");
RuntimeLoader.setWasmFallbackUrl(null);
export default function Sunny({
  size,
  clip = "sunny",
}: {
  size: number;
  clip?: keyof typeof clips;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [failed, fail] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const player = new Rive({
      canvas: ref.current,
      buffer: clips[clip].slice(0),
      stateMachine: "Reward",
      autoplay: true,
      onLoad: () => player.resizeDrawingSurfaceToCanvas(),
      onLoadError: () => fail(true),
    });
    return () => player.cleanup();
  }, [size, clip]);
  if (failed)
    return clip === "sunny" ? (
      <Picture art="🌟" size={size * 0.75} />
    ) : (
      <Image
        source={require("../assets/icon.png")}
        style={{
          width: size * 0.8,
          height: size * 0.8,
          borderRadius: size * 0.3,
        }}
      />
    );
  return (
    <canvas
      aria-hidden
      ref={ref}
      style={{
        display: "block",
        width: size,
        height: (size * 5) / 6,
        pointerEvents: "none",
      }}
    />
  );
}
