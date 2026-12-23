import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function Exercise13() {
  const [count, setCount] = useState(0);

  // Load on mount
  useEffect(() => {
    AsyncStorage.getItem("count").then((value) => {
      if (value) setCount(parseInt(value));
    });
  }, []);

  // Save on change
  useEffect(() => {
    AsyncStorage.setItem("count", count.toString());
  }, [count]);

  return (
    <BorderedView>
      <SubHeading
        text="Exercise 13: Persisted Counter with AsyncStorage"
        detail="Extend Exercise 1 to save the count to device storage."
      />
      <Spacer />
    </BorderedView>
  );
}
