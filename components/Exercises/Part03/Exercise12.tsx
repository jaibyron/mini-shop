import { Dimensions, ScaledSize, Text } from "react-native";
import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";
import { useEffect, useState } from "react";

export function Exercise12() {
  const [dimensions, setDimensions] = useState<ScaledSize>();
  useEffect(() => {
    const subscription = Dimensions.addEventListener(
      "change",
      ({ window }: { window: ScaledSize }) => {
        setDimensions(window);
      },
    );

    return () => subscription.remove();
  }, []);

  return (
    <BorderedView>
      <SubHeading
        text="Exercise 12: Window Dimensions Listener"
        detail="Display the current screen width and height, updating on rotation."
      />
      <Spacer />
      <Text>Screen Width:{dimensions?.width}</Text>
      <Text>Screen Height:{dimensions?.height}</Text>
    </BorderedView>
  );
}
