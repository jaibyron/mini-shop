import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";

export function Exercise22() {
  return (
    <BorderedView>
      <SubHeading
        text="Exercise 22: Stable Callback for Child Component"
        detail="Pass an increment function to a child component without causing unnecessary re-renders."
      />
      <Spacer />
    </BorderedView>
  );
}
