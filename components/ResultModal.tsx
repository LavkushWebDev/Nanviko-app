import { Confetti } from "@/components/Confetti";
import { AnimatedMascot } from "@/components/mascot/AnimatedMascot";
import { RewardStar } from "@/components/RewardStar";
import { Modal, View, useWindowDimensions } from "react-native";
import { router } from "expo-router";
import { Box, AppButton, T } from "./ui";
import { useText } from "@/store/preferences";
import { c } from "@/constants/theme";
export function ResultModal({
  result,
  restart,
}: {
  result: string;
  restart: () => void;
}) {
  const t = useText();
  const size = Math.min(157, (useWindowDimensions().width - 80) / 2);
  return (
    <Modal
      transparent
      animationType="fade"
      visible={!!result}
      onRequestClose={() => router.back()}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: "#30284099",
          justifyContent: "center",
          padding: 20,
        }}
      >
        <Box bg={c.paper}>
          {result ? (
            <View style={{ flexDirection: "row", justifyContent: "center" }}>
              <AnimatedMascot expression="celebrating" size={size} />
              <RewardStar size={size} />
            </View>
          ) : null}
          <T center bold size={26}>
            {t("Great effort!", "बहुत खूब!")}
          </T>
          <T center size={22}>
            {result}
          </T>
          <AppButton label={t("Again", "फिर खेलें")} onPress={restart} />
          <AppButton
            bg={c.lilac}
            label={t("Done", "पूरा हुआ")}
            onPress={() => router.back()}
          />
        </Box>
        {!!result && <Confetti />}
      </View>
    </Modal>
  );
}
