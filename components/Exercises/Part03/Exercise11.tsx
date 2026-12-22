import { TextInput, StyleSheet, Text } from "react-native";
import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";
import { useEffect, useState } from "react";

export function Exercise11() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    if (debouncedQuery.trim() === "") return;
    console.log("Searching for:", debouncedQuery);
  }, [debouncedQuery]);

  const isTyping = query !== debouncedQuery;

  return (
    <BorderedView>
      <SubHeading
        text="Exercise 11: Debounced Search"
        detail="Create a search input that only `searches` after the user stops typing for 500ms."
      />
      <Spacer />
      <TextInput
        style={styles.input}
        placeholder="Search Text"
        onChangeText={(text) => {
          setQuery(text);
        }}
        value={query}
      />
      <Spacer />
      {isTyping && <Text>Typing...</Text>}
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
