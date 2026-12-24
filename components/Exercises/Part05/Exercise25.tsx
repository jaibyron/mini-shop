import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";

export function Exercise25() {
  return (
    <BorderedView>
      <SubHeading
        text="Exercise 25: Render Counter (Understanding When Memoization Helps)"
        detail="Build a component that visually shows render counts to understand when useMemo and useCallback actually matter."
      />
      <Spacer />
    </BorderedView>
  );
}
