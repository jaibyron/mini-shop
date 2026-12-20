import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Spacer } from "../../Spacer";
import { SubHeading } from "../Common";
import { BorderedView } from "../../BorderedView";
import { useState } from "react";

export function Part01Ex06() {
  const [quantity, setQuanity] = useState(1);
  const ITEM_PRICE = 9.99;
  const increment = () => setQuanity((prev) => Math.min(prev + 1, 10));
  const decrement = () => setQuanity((prev) => Math.max(prev - 1, 1));
  const itemText = () => {
    return quantity > 1 ? "items" : "item";
  };
  return (
    <BorderedView>
      <SubHeading
        text="Exercise 6: Quantity Selector"
        detail="Build a product quantity selector"
      />
      <Spacer />
      <View style={styles.row}>
        {/* Buttons, stacked vertically (like a Column inside a Row) */}
        <View style={styles.buttonContainer}>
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
          <Text style={styles.valueText}>
            {quantity} {itemText()} :{" "}
          </Text>
        </View>

        <View style={styles.valueContainer}>
          <Text style={styles.valueText}>
            £{(quantity * ITEM_PRICE).toFixed(2)}
          </Text>
        </View>
      </View>
    </BorderedView>
  );
}

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
  },
  buttonContainer: {
    flex: 1,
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
    flex: 2,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  valueText: {
    fontSize: 24,
  },
});
