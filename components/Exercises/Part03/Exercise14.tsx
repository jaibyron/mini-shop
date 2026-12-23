import { View } from "react-native";
import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";

export function Exercise14() {
  return (
    <BorderedView>
      <SubHeading
        text="Exercise 14: Auto-Save Form"
        detail="Build a notes field that auto-saves 2 seconds after the user stops typing."
      />
      <Spacer />
    </BorderedView>
  );
}
