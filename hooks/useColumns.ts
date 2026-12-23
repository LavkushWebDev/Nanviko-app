import { columnsFor } from "@/utils/layout";
import { useWindowDimensions } from "react-native";
export function useColumns() {
  const { width } = useWindowDimensions();
  return columnsFor(width);
}
