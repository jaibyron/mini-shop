import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";

export function Exercise39() {
  return (
    <BorderedView>
      <SubHeading
        text="Exercise 39: useEffectEvent"
        detail={"Use React 19.2's useEffectEvent to separate \"reactive\" values from \"values I only want to read\"."}
      />
      <Spacer />
    </BorderedView>
  );
}
