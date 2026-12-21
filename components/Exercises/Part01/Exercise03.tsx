import { useState } from "react";
import { TextInput, StyleSheet, Text } from "react-native";
import { Spacer } from "../../Spacer";
import { SubHeading } from "../Common";
import { BorderedView } from "../../BorderedView";

export function Exercise03() {
  const [text, setText] = useState("Useless Multiline Placeholder");
  const [textColour, setTextColour] = useState("black");

  return (
    <BorderedView>
      <SubHeading
        text="Exercise 3: Character Counter"
        detail="Create a TextInput with a live character count display."
      />
      <Spacer />
      <TextInput
        editable
        multiline
        numberOfLines={4}
        maxLength={200}
        onChangeText={(text) => {
          setTextColour(getTextColour(text.length));
          setText(text);
        }}
        value={text}
        style={styles.ex3textInput}
      />
      <Spacer />
      <Text style={{ color: textColour }}>{text.length}/100 characters</Text>
    </BorderedView>
  );
}

function getTextColour(textLength: number): string {
  return textLength > 30 ? "red" : "black";
}
export const styles = StyleSheet.create({
  ex2showButton: {
    alignSelf: "flex-start",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "black",
    padding: 8,
  },
  ex3textInput: {
    padding: 10,
    minHeight: 80,
    // Android centres multiline text vertically by default; iOS starts at the top.
    textAlignVertical: "top",
    borderColor: "#000",
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: "white",
  },
});
