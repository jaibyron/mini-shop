import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";

export function Exercise34() {
  return (
    <BorderedView>
      <SubHeading
        text="Exercise 34: Avoiding Stale Closures"
        detail="Demonstrate and fix a stale closure bug using useRef."
      />
      <Spacer />
    </BorderedView>
  );
}
