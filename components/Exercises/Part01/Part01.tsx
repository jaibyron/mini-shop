import { Exercise05 } from "./Exercise05";
import { Exercise01 } from "./Exercise01";
import { Exercise02 } from "./Exercise02";
import { Exercise03 } from "./Exercise03";
import { Exercise04 } from "./Exercise04";
import { Exercise06 } from "./Exercise06";
import { SafeAreaView } from "react-native-safe-area-context";

export function Part01() {
  return (
    <SafeAreaView edges={["left", "right"]}>
      <Exercise01 />
      <Exercise02 />
      <Exercise03 />
      <Exercise04 />
      <Exercise05 />
      <Exercise06 />
    </SafeAreaView>
  );
}
