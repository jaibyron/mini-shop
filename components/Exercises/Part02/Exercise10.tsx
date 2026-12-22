import { useEffect, useState } from "react";
import { BorderedView } from "../../BorderedView";
import { Spacer } from "../../Spacer";
import { AppButton, showAlert, SubHeading } from "../Common";
import { StyleSheet, Text, TextInput, View } from "react-native";

export function Exercise10() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [text, setText] = useState("");
  const [complete, setComplete] = useState(false);

  function handleStart() {
    if (Number(text) === 0) {
      showAlert("Invalid input", "Please enter a number greater than zero.");
      return;
    }
    setSeconds(Number(text));
    setIsRunning(true);
    setComplete(false);
  }

  function handleReset() {
    setSeconds(0);
    setIsRunning(false);
    setComplete(false);
  }

  useEffect(() => {
    if (!isRunning) return;

    if (seconds === 0) {
      setIsRunning(false);
      setComplete(true);
      console.log("Timer reached zero");
      return;
    }

    const timeout = setTimeout(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [isRunning, seconds]);

  return (
    <BorderedView>
      <SubHeading
        text="Exercise 10: Countdown Timer"
        detail="Build a countdown from a user-specified number of seconds."
      />
      <Spacer />
      <TextInput
        value={text}
        onChangeText={(newText) => setText(newText.replace(/[^0-9]/g, ""))}
        keyboardType="number-pad"
        maxLength={4}
        placeholder="Enter a number"
        style={styles.textInput}
        editable={!isRunning}
      />
      <Spacer />
      <Text style={styles.timerText}>{formattedTime(seconds)}</Text>
      <Spacer />

      {complete && <Text>Timer Complete!</Text>}

      <Spacer />
      <View style={styles.buttonRow}>
        <AppButton title="Start" onPress={handleStart} disabled={isRunning} />
        <AppButton title="Reset" onPress={handleReset} colour="#302b2b" />
      </View>
    </BorderedView>
  );
}

function formattedTime(seconds: number): string {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const remainingSeconds = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    borderColor: "black",
    borderRadius: 8,
    borderWidth: 2,
    backgroundColor: "red",
    marginTop: 8,
    padding: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
  },
  timerText: {
    fontSize: 40,
    fontWeight: "bold",
  },
  textInput: {
    padding: 10,
    minHeight: 32,
    borderColor: "#000",
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: "white",
  },
});
