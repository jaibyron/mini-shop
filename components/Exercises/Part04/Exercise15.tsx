import { BorderedView } from "../../BorderedView";
import { SubHeading } from "../Common";
import { Spacer } from "../../Spacer";
import { useEffect, useState } from "react";
import { Switch, StyleSheet, View, Text } from "react-native";

type Quote = { id: number; quote: string; author: string };

export function Exercise15() {
  const [isPolling, setIsPolling] = useState(false);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [now, setNow] = useState(Date.now());

  // Fetch data on mount
  useEffect(() => {
    fetchData();
  }, []);

  // Polling
  useEffect(() => {
    if (!isPolling) return;

    fetchData();

    const interval = setInterval(() => {
      fetchData();
    }, 10000);

    return () => clearInterval(interval);
  }, [isPolling]);

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  function fetchData() {
    fetch("https://dummyjson.com/quotes/random")
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((data) => {
        setQuote(data);
        setLastUpdated(new Date());
      })
      .catch(console.error);
  }

  function lastUpdatedPeriodInSeconds(): string {
    if (!lastUpdated) return "Never";

    const seconds = Math.max(
      0,
      Math.floor((now - lastUpdated.getTime()) / 1000),
    );
    return `${seconds} seconds ago`;
  }

  return (
    <BorderedView>
      <SubHeading
        text="Exercise 15: Polling Data"
        detail="Fetch data every 10 seconds automatically."
      />
      <Spacer />
      <View style={styles.switchRow}>
        <Switch
          // Use the value the Switch passes in instead of
          // onValueChange={() => setIsPolling((p) => !p)}
          //
          // Rule of thumb: if the event gives you the new value, use it.
          // If you're calculating from the old value, use the functional form.
          onValueChange={(newValue) => setIsPolling(newValue)}
          value={isPolling}
        />
        {isPolling ? <Text>Stop Polling</Text> : <Text>Start Polling</Text>}
      </View>
      <Spacer />
      {quote && (
        <View style={styles.quoteColumn}>
          {quote && <Text>{quote.quote}</Text>}
          {quote && <Text> - {quote.author}</Text>}
        </View>
      )}
      <Spacer />
      <Text>Last updated:{lastUpdatedPeriodInSeconds()}</Text>
    </BorderedView>
  );
}

const styles = StyleSheet.create({
  switchRow: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
  },
  quoteColumn: {
    flexDirection: "column",
    gap: 20,
    alignItems: "center",
  },
});
