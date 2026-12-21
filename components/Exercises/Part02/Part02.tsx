import { Exercise07 } from "./Exercise07";
import { Exercise08 } from "./Exercise08";
import { Exercise09 } from "./Exercise09";
import { SafeAreaView } from "react-native-safe-area-context";
import { Exercise10 } from "./Exercise10";

export function Part02() {
  return (
    <SafeAreaView edges={["left", "right"]}>
      <Exercise07 />
      <Exercise08 />
      <Exercise09 />
      <Exercise10 />
    </SafeAreaView>
  );
}
