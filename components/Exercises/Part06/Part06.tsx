import { SafeAreaView } from "react-native-safe-area-context";
import { Exercise27 } from "./Exercise27";
import { Exercise28 } from "./Exercise28";
import { Exercise29 } from "./Exercise29";
import { Exercise30 } from "./Exercise30";
import { Exercise31 } from "./Exercise31";
import { Exercise32 } from "./Exercise32";
import { Exercise33 } from "./Exercise33";
import { Exercise34 } from "./Exercise34";

export function Part06() {
  return (
    <SafeAreaView edges={["left", "right"]}>
      <Exercise27 />
      <Exercise28 />
      <Exercise29 />
      <Exercise30 />
      <Exercise31 />
      <Exercise32 />
      <Exercise33 />
      <Exercise34 />
    </SafeAreaView>
  );
}
