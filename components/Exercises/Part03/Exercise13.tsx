import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export function Exercise13() {
  const [count, setCount] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);

  // Load on mount
  useEffect(() => {
    AsyncStorage.getItem("count")
      .then((value) => {
        if (value) setCount(parseInt(value));
      })
      .finally(() => setIsHydrated(true));
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    AsyncStorage.setItem("count", String(count));
  }, [count, isHydrated]);

  return (
    <BorderedView>
      <SubHeading
        text="Exercise 13: Persisted Counter with AsyncStorage"
        detail="Extend Exercise 1 to save the count to device storage."
      />
      <Spacer />
      <View style={styles.row}>
        {/* Buttons, stacked vertically (like a Column inside a Row) */}
        <View style={styles.column}>
          <Pressable style={styles.circleButton} onPress={increment}>
            <Ionicons name="add" size={24} color="white" />
          </Pressable>
          <Pressable style={styles.circleButton} onPress={decrement}>
            <Ionicons name="remove" size={24} color="white" />
          </Pressable>
        </View>

        {/* The current value. This is the only native view that actually
            changes when a button is tapped. */}
        <View style={styles.valueContainer}>
          <Text style={styles.valueText}>{count}</Text>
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
