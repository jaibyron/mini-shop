import { SafeAreaView } from "react-native-safe-area-context";
import { Exercise11 } from "./Exercise11";
import { Exercise12 } from "./Exercise12";
import { Exercise13 } from "./Exercise13";
import { Exercise14 } from "./Exercise14";

export function Part03() {
  return (
    <SafeAreaView edges={["left", "right"]}>
      <Exercise11 />
      <Exercise12 />
      <Exercise13 />
      <Exercise14 />
    </SafeAreaView>
  );
}
