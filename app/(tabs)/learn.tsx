import { Page, ScreenHeader } from "@/components/ui";
import { Categories } from "@/features/Categories";
import { useText } from "@/store/preferences";
export default function Learn() {
  return (
    <Page>
      <ScreenHeader back={false} title={useText()("Explore", "आओ सीखें")} />
      <Categories />
    </Page>
  );
}
