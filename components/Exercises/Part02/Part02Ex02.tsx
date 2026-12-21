import { useEffect, useState } from "react";
import { BorderedView } from "../../BorderedView";
import { Spacer } from "../../Spacer";
import { SubHeading } from "../Common";
import { Pressable, StyleSheet, Text, View } from "react-native";

export function Part02Ex02() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <BorderedView>
      <SubHeading
        text="Exercise 8: Timer / Stopwatch"
        detail="Build a stopwatch that counts seconds."
      />
      <Spacer />
      <Text style={styles.timer}>{formattedTime(seconds)}</Text>
      <View style={styles.buttonRow}>
        <Pressable
          style={styles.button}
          onPress={() => {
            setIsRunning(!isRunning);
          }}
        >
          <Text style={styles.buttonText}>{isRunning ? "Pause" : "Start"}</Text>
        </Pressable>
        <Pressable
          style={styles.button}
          onPress={() => {
            setSeconds(0);
            setIsRunning(false);
          }}
        >
          <Text style={styles.buttonText}>Reset</Text>
        </Pressable>
      </View>
    </BorderedView>
  );

  function formattedTime(seconds: number): string {
    const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
    const remainingSeconds = String(seconds % 60).padStart(2, "0");
    return `${minutes}:${remainingSeconds}`;
  }
}

export const styles = StyleSheet.create({
  timer: {
    fontSize: 24,
    fontWeight: "bold",
  },
  button: {
    flex: 1,
    borderRadius: 8,
    borderColor: "black",
    borderWidth: 2,
    backgroundColor: "red",
    padding: 8,
    marginTop: 8,
  },
  buttonText: {
    textAlign: "center",
    color: "white",
    fontWeight: "bold",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
  },
});
