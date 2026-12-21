import { useEffect, useState } from "react";
import { BorderedView } from "../../BorderedView";
import { Spacer } from "../../Spacer";
import { SubHeading } from "../Common";
import { Text, StyleSheet, Pressable, ActivityIndicator } from "react-native";

type Quote = { id: number; quote: string; author: string };

export function Exercise09() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [loading, setLoading] = useState(true); // true, because the first fetch starts on mount

  const handleGetAnother = () => {
    setLoading(true);
    setReloadKey((prev) => prev + 1);
  };

  useEffect(() => {
    // const delay = Math.floor(Math.random() * 3000);
    // fetch(`https://dummyjson.com/quotes/random?delay=${delay}`)
    //   .then((response) => response.json())
    //   .then((data) => {
    //     console.log(`Request ${reloadKey} arrived after ${delay}ms`);
    //     setQuote(data);
    //     setLoading(false);
    //   })
    //   .catch(console.error);

    const controller = new AbortController();
    const delay = Math.floor(Math.random() * 3000);

    fetch(`https://dummyjson.com/quotes/random?delay=${delay}`, {
      signal: controller.signal,
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(`Request ${reloadKey} arrived after ${delay}ms`);
        setQuote(data);
      })
      .catch((e) => {
        if (!controller.signal.aborted) console.error(e);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [reloadKey]);

  return (
    <BorderedView>
      <SubHeading
        text="Exercise 9: Fetch Data on Mount"
        detail="Fetch and display a random joke when the screen loads."
      />
      <Spacer />
      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        quote && (
          <Text>
            "{quote.quote}" - {quote.author}
          </Text>
        )
      )}
      <Pressable style={styles.button} onPress={handleGetAnother}>
        <Text style={styles.buttonText}>Get Another</Text>
      </Pressable>
    </BorderedView>
  );
}

const styles = StyleSheet.create({
  button: {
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
});
