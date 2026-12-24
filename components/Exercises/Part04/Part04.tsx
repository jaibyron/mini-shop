import { SafeAreaView } from "react-native-safe-area-context";
import { Exercise15 } from "./Exercise15";
import { Exercise16 } from "./Exercise16";
import { Exercise17 } from "./Exercise17";
import { Exercise18 } from "./Exercise18";
import { Exercise19 } from "./Exercise19";
import { Exercise20 } from "./Exercise20";

export function Part04() {
  return (
    <SafeAreaView edges={["left", "right"]}>
      <Exercise15 />
      <Exercise16 />
      <Exercise17 />
      <Exercise18 />
      <Exercise19 />
      <Exercise20 />
    </SafeAreaView>
  );
}
