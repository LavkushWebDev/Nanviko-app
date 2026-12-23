import { clips } from "@/data/sunny";
import { Image } from "react-native";
import { RiveView, useRiveFile } from "@rive-app/react-native";
import { useState } from "react";

import { Picture } from "./Picture";

export default function Sunny({
  size,
  clip = "sunny",
}: {
  size: number;
  clip?: keyof typeof clips;
}) {
  const { riveFile, error } = useRiveFile(clips[clip]);
  const [failed, fail] = useState(false);
  if (!riveFile || error || failed)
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
    <RiveView
      file={riveFile}
      stateMachineName="Reward"
      autoPlay
      style={{ width: size, height: (size * 5) / 6 }}
      onError={() => fail(true)}
    />
  );
}
