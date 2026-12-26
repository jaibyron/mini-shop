import { useState } from "react";
import { TextInput, StyleSheet, Text } from "react-native";
import { Spacer } from "../../Spacer";
import { CommonStyles, SubHeading } from "../Common";
import { BorderedView } from "../../BorderedView";

export function Exercise03() {
  const [text, setText] = useState("Useless Multiline Placeholder");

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
          setText(text);
        }}
        value={text}
        style={CommonStyles.multiLineTextInput}
      />
      <Spacer />
      <Text style={{ color: getTextColour(text.length) }}>
        {text.length}/100 characters
      </Text>
    </BorderedView>
  );
}

function getTextColour(textLength: number): string {
  return textLength > 30 ? "red" : "black";
}
export const styles = StyleSheet.create({
  showButton: {
    alignSelf: "flex-start",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "black",
    padding: 8,
  },
});
