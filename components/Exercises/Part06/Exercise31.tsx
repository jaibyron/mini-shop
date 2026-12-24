import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";

export function Exercise31() {
  return (
    <BorderedView>
      <SubHeading
        text="Exercise 31: Uncontrolled Form with Refs"
        detail="Build a form where you read values on submit using refs instead of state."
      />
      <Spacer />
    </BorderedView>
  );
}
