import { TextInput, StyleSheet, Text } from "react-native";
import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";
import { useEffect, useState } from "react";

export function Exercise11() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const isTyping = query !== debouncedQuery;
  // 1.No syncing: "Typing..." is calculated,
  // so it can't get stuck on or off.
  //

  // 2.The search runs when its input changes: later swap the console.log
  // for a real fetch, with the AbortController from Exercise 9.
  //

  // 3.It's the useDebounce pattern: in Exercise 38 you need to extract it into a hook,
  // const debouncedQuery = useDebounce(query, 500), and this version is nearly there.
  //

  // First effect: Determines when the search should happen.
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => clearTimeout(timeout);
  }, [query]);

  // Second effect: Determines what happens when the debounced value changes.
  useEffect(() => {
    if (debouncedQuery.trim() === "") return;
    // API Request might go here
    console.log("Searching for:", debouncedQuery);
  }, [debouncedQuery]);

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
      <Spacer />
      <Text>Searching for : {debouncedQuery}</Text>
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
