import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";

export function Exercise40() {
  return (
    <BorderedView>
      <SubHeading
        text="Exercise 40: AppState Listener"
        detail="Pause the stopwatch automatically when the app goes to the background, and resume it when the app comes back."
      />
      <Spacer />
    </BorderedView>
  );
}
