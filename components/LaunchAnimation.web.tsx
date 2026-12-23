import { ActivityIndicator } from "react-native";
import { c } from "@/constants/theme";
export default function LaunchAnimation() {
  return <ActivityIndicator size="large" color={c.purple} />;
}
