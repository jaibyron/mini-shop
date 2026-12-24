import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";

export function Exercise35() {
  return (
    <BorderedView>
      <SubHeading
        text="Exercise 35: Cart with useReducer"
        detail="Rebuild the cart's add/remove/clear logic with useReducer, without using Redux."
      />
      <Spacer />
    </BorderedView>
  );
}
