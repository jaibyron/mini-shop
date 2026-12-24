import { SafeAreaView } from "react-native-safe-area-context";
import { Exercise21 } from "./Exercise21";
import { Exercise22 } from "./Exercise22";
import { Exercise23 } from "./Exercise23";
import { Exercise24 } from "./Exercise24";
import { Exercise25 } from "./Exercise25";
import { Exercise26 } from "./Exercise26";

export function Part05() {
  return (
    <SafeAreaView edges={["left", "right"]}>
      <Exercise21 />
      <Exercise22 />
      <Exercise23 />
      <Exercise24 />
      <Exercise25 />
      <Exercise26 />
    </SafeAreaView>
  );
}
