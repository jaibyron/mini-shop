import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";

export function Exercise24() {
  return (
    <BorderedView>
      <SubHeading
        text="Exercise 24: Debounced Search with useCallback"
        detail="Combine useCallback with a debounced search handler."
      />
      <Spacer />
    </BorderedView>
  );
}
