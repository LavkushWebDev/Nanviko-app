import { Tabs } from "expo-router";
import { CustomTabBar } from "@/components/CustomTabBar";
export default function Layout() {
  return (
    <Tabs
      backBehavior="initialRoute"
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      {["index", "learn", "play", "stories", "rewards"].map((name) => (
        <Tabs.Screen key={name} name={name} />
      ))}
    </Tabs>
  );
}
