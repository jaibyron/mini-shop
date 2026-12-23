import { TextInput, StyleSheet, Text } from "react-native";
import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "exercise14Text";

export function Exercise14() {
  const [text, setText] = useState("");
  const [debouncedText, setDebouncedText] = useState("");
  const [isHydrated, setIsHydrated] = useState(false);
  // The text currently in storage. null until the first load finishes.
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  // Hides "Saved!" when the note has only been loaded, not edited.
  const [hasEdited, setHasEdited] = useState(false);

  // Derived, so they can never get out of step with the real state.
  const saving = text !== debouncedText;
  const showSaved = hasEdited && !saving && text === lastSaved;

  // Wait for typing to pause for 2 seconds.
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedText(text);
    }, 2000);

    return () => {
      clearTimeout(timeout);
    };
  }, [text]);

  // Load on mount
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        const loaded = value ?? "";
        setText(loaded);
        setDebouncedText(loaded); // so it doesn't show "Saving..." straight away
        setLastSaved(loaded); // storage already holds this, so no need to write it back
      })
      .finally(() => setIsHydrated(true));
  }, []);

  // Save once typing has paused, and only if the text has changed.
  useEffect(() => {
    if (!isHydrated || debouncedText === lastSaved) return;
    AsyncStorage.setItem(STORAGE_KEY, debouncedText).then(() =>
      setLastSaved(debouncedText),
    );
  }, [debouncedText, isHydrated, lastSaved]);

  return (
    <BorderedView>
      <SubHeading
        text="Exercise 14: Auto-Save Form"
        detail="Build a notes field that auto-saves 2 seconds after the user stops typing."
      />
      <Spacer />
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={(value) => {
          setText(value);
          setHasEdited(true);
        }}
        editable={isHydrated}
      />
      <Spacer />
      {saving && <Text>Saving...</Text>}
      <Spacer />
      {showSaved && <Text>Saved!</Text>}
    </BorderedView>
  );
}

const styles = StyleSheet.create({
  input: {
    marginVertical: 8,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 8,
    backgroundColor: "white",
    height: 32,
  },
});
