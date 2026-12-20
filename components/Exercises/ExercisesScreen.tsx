import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Spacer } from "../Spacer";
import { MainHeading, SubHeading, CommonStyles } from "./Common";
import { Part01 } from "./Part01/Part01";

import { Host, List, ListItem } from "@expo/ui";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ExercisesStackParamList } from "../../types/navigation";

const exercises = [
  { id: "1", title: "Part 1: useState Fundamentals" },
  { id: "2", title: "Part 2: useEffect Basics" },
  { id: "3", title: "Part 3: useEffect Advanced Patterns" },
  { id: "4", title: "Part 4: Combining useState and useEffect" },
  { id: "5", title: "Part 5: Combining useMemo & useCallback" },
  { id: "6", title: "Part 6: Combining useRef" },
  { id: "7", title: "Part 7: Combining useReducer" },
];

export default function ExercisesScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<ExercisesStackParamList>>();

  return (
    <SafeAreaView edges={["left", "right"]} style={styles.container}>
      <Host style={{ flex: 1 }}>
        <List>
          {exercises.map((item) => (
            <ListItem
              key={item.id}
              onPress={() =>
                navigation.navigate("ExerciseDetail", {
                  id: item.id,
                  title: item.title,
                })
              }
              trailing={
                // ListItem needs a fixed size here, or the icon's slot
                // stretches and the chevron is no longer right-aligned.
                <View style={styles.chevron}>
                  <Ionicons name="chevron-forward" size={16} color="gray" />
                </View>
              }
            >
              {item.title}
            </ListItem>
          ))}
        </List>
      </Host>
    </SafeAreaView>
  );
}

export function GeneralUiScreen02() {
  return (
    <SafeAreaView edges={["left", "right"]} style={styles.container}>
      <ScrollView automaticallyAdjustKeyboardInsets>
        <MainHeading text="Part 1: useState Fundamentals" />
        <Part01 />
        <MainHeading text="Part 2: useEffect Basics" />
        <View style={CommonStyles.borderedView}>
          <SubHeading text="Exercise 7: Document Title (Web) / Console Logger" />
          <Spacer />
        </View>
        <View style={CommonStyles.borderedView}>
          <SubHeading text="Exercise 8: Timer / Stopwatch" />
          <Spacer />
        </View>
        <View style={CommonStyles.borderedView}>
          <SubHeading text="Exercise 9: Fetch Data on Mount" />
          <Spacer />
        </View>
        <View style={CommonStyles.borderedView}>
          <SubHeading text="Exercise 10: Countdown Timer" />
          <Spacer />
        </View>
        <MainHeading text="Part 3: useEffect Advanced Patterns" />
        <View style={CommonStyles.borderedView}>
          <SubHeading text="Exercise 11: Debounced Search" />
          <Spacer />
        </View>
        <View style={CommonStyles.borderedView}>
          <SubHeading text="Exercise 12: Window Dimensions Listener" />
          <Spacer />
        </View>
        <View style={CommonStyles.borderedView}>
          <SubHeading text="Exercise 13: Persisted Counter with AsyncStorage" />
          <Spacer />
        </View>
        <View style={CommonStyles.borderedView}>
          <SubHeading text="Exercise 14: Auto-Save Form" />
          <Spacer />
        </View>
        <MainHeading text="Part 4: Combining useState and useEffect" />
        <View style={CommonStyles.borderedView}>
          <SubHeading text="Exercise 15: Polling Data" />
          <Spacer />
        </View>
        <View style={CommonStyles.borderedView}>
          <SubHeading text="Exercise 16: Multi-Step Form Wizard" />
          <Spacer />
        </View>
        <View style={CommonStyles.borderedView}>
          <SubHeading text="Exercise 17: Infinite Scroll List" />
          <Spacer />
        </View>
        <View style={CommonStyles.borderedView}>
          <SubHeading text="Exercise 18: Real-Time Clock" />
          <Spacer />
        </View>
        <View style={CommonStyles.borderedView}>
          <SubHeading text="Exercise 19: Animation Controller" />
          <Spacer />
        </View>
        <View style={CommonStyles.borderedView}>
          <SubHeading text="Exercise 20: Data Sync Indicator" />
          <Spacer />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  chevron: {
    width: 16,
    height: 16,
  },
});
