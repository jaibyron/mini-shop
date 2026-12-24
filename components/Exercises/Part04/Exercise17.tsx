import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";

export function Exercise17() {
  return (
    <BorderedView>
      <SubHeading
        text="Exercise 17: Infinite Scroll List"
        detail="Load more items as the user scrolls to the bottom."
      />
      <Spacer />
    </BorderedView>
  );
}
