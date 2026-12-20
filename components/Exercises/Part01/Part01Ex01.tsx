import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Spacer } from "../../Spacer";
import { SubHeading } from "../Common";
import { BorderedView } from "../../BorderedView";

/**
 * Exercise 1: Counter
 *
 * Shows how local state (useState) causes the UI to update.
 *
 * ── Flutter mental model ───────────────────────────────────────────────
 * This whole function is like the build() method of a StatefulWidget.
 * React calls it every time the UI needs to be rebuilt. There is no
 * separate State class: useState() is how the function "remembers" a
 * value between calls.
 *
 *   Flutter                              React
 *   -----------------------------------  ----------------------------------
 *   int counter = 0;  (field in State)   const [counter, setCounter] = useState(0);
 *   setState(() => counter++);           setCounter(prev => prev + 1);
 *   build() runs again                   this function runs again ("re-render")
 *
 * ── When does this function run? ───────────────────────────────────────
 *  1. First time it appears on screen ("mount"). useState(0) creates the
 *     state and sets it to 0.
 *  2. After setCounter() is called with a different value. useState(0)
 *     now returns the stored value. The 0 is only used on the first run.
 *  3. When the parent component re-renders. As in Flutter, a parent's
 *     rebuild rebuilds its children too. Wrapping this component in
 *     React.memo skips this when the props haven't changed (roughly like
 *     a const widget in Flutter).
 *
 *  It does NOT run if you set the state to the value it already has
 *  (React compares the two using Object.is). This is different from
 *  Flutter, where setState() always schedules a rebuild.
 *
 * ── What a re-render actually costs ────────────────────────────────────
 * A re-render runs this whole function again and produces a new
 * description of the UI, including SubHeading, Spacer, the icons, and so
 * on. Like Flutter's widget tree, that description is cheap to create.
 * React then compares it with the previous one and updates only the
 * native views that differ. Flutter does the same thing with its Element
 * tree. Here, the only thing that changes is the Text showing the number.
 */
export function Part01Ex01() {
  const [counter, setCounter] = useState(0);

  // ── Key difference from Flutter: `counter` is a snapshot ─────────────
  //
  // In Flutter, `counter` is a field on the State object, so after
  // setState(() => counter++) the field already holds the new value.
  //
  // In React, `counter` is a plain const local variable, created fresh
  // on each render. Calling setCounter() does NOT change it. Instead it:
  //   1. adds the update to a queue, and
  //   2. schedules a re-render.
  // The new value only shows up in the NEXT call of this function, as a
  // new `counter` variable.
  //
  // ── Two ways to call the setter ───────────────────────────────────────
  //
  //   setCounter(counter + 1)
  //     "Set the state to (the value I saw in this render) + 1."
  //     Uses the snapshot, which might be out of date.
  //
  //   setCounter(prev => prev + 1)       <- "functional updater"
  //     "Whatever the state is by the time this update is applied,
  //      add 1 to it." React passes in the latest value, including
  //      any updates still waiting in the queue.
  //
  // Example: both calls happen inside one tap, starting from 0.
  //
  //   setCounter(counter + 1);       // queue: "set to 0 + 1" -> 1
  //   setCounter(counter + 1);       // queue: "set to 0 + 1" -> 1 (again!)
  //   // result: 1, because `counter` is still 0 in this render.
  //
  //   setCounter(prev => prev + 1);  // queue: 0 -> 1
  //   setCounter(prev => prev + 1);  // queue: 1 -> 2
  //   // result: 2
  //
  // The same problem shows up in delayed code, such as a setTimeout
  // callback or code after an `await`. That code was created during one
  // particular render and keeps that render's `counter`. The component
  // may re-render many times while it waits, but each re-render creates
  // a NEW `counter` variable that the waiting code never sees. When it
  // finally runs, it uses the old value.
  // Rule of thumb: if the new state depends on the old state, use the
  // functional form.
  //
  // ── Batching ──────────────────────────────────────────────────────────
  // If one handler calls the setter several times, React applies all the
  // queued updates and then re-renders ONCE, not once per call. (In
  // Flutter, calling setState twice in one frame also leads to a single
  // build().)
  //
  // ── About these handler functions ─────────────────────────────────────
  // `increment` and `decrement` are new function objects on every render.
  // That's fine here. It only matters if you pass them to a child wrapped
  // in React.memo: the child would see a "new" prop every time and
  // re-render anyway. In that case, wrap them in useCallback so they keep
  // the same identity between renders.
  const increment = () => setCounter((prev) => prev + 1);
  const decrement = () => setCounter((prev) => prev - 1);

  return (
    <BorderedView>
      <SubHeading
        text="Exercise 1: Counter"
        detail="Build a counter with increment and decrement buttons.
"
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
          <Text style={styles.valueText}>{counter}</Text>
        </View>
      </View>
    </BorderedView>
  );
}

// Styles are created once, when the file loads, outside the component.
// Each render reuses the same objects, much like using `const TextStyle(...)`
// in Flutter. Writing style={{ ... }} inline instead would create a new
// object on every render.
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
