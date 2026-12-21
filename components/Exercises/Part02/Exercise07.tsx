import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Spacer } from "../../Spacer";
import { SubHeading } from "../Common";
import { BorderedView } from "../../BorderedView";
import { Ionicons } from "@expo/vector-icons";

export function Exercise07() {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    console.log("Count changed to:", counter);
    return () => {
      console.log("useEffect Cleanup : Exercise07");
    };
  }, [counter]);

  const increment = () => setCounter((prev) => prev + 1);
  const decrement = () => setCounter((prev) => prev - 1);

  return (
    <BorderedView>
      <SubHeading
        text="Exercise 7: Console Logger"
        detail="Log a message every time a counter value changes."
      />
      <Spacer />

      <View style={styles.row}>
        <View style={styles.column}>
          <Pressable style={styles.circleButton} onPress={increment}>
            <Ionicons name="add" size={24} color="white" />
          </Pressable>
          <Pressable style={styles.circleButton} onPress={decrement}>
            <Ionicons name="remove" size={24} color="white" />
          </Pressable>
        </View>
        <View style={styles.valueContainer}>
          <Text style={styles.valueText}>{counter}</Text>
        </View>
      </View>
    </BorderedView>
  );
}

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
  },
  column: {
    flexDirection: "column",
  },
  circleButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "red",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 4,
  },
  valueContainer: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  valueText: {
    fontSize: 48,
  },
});
