import { ScrollView, StyleSheet, Text } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { ExercisesStackParamList } from "../../types/navigation";
import { CommonStyles } from "./Common";
import { parts } from "./parts";
import { TabScreenView } from "../TabScreenView";

type Props = NativeStackScreenProps<ExercisesStackParamList, "ExerciseDetail">;

export default function ExerciseDetailScreen({ route }: Props) {
  const part = parts.find((p) => p.id === route.params.id);
  const Component = part?.Component;

  return (
    <TabScreenView style={styles.root}>
      <ScrollView
        style={CommonStyles.container}
        automaticallyAdjustKeyboardInsets
      >
        {Component ? <Component /> : <Text>Coming soon</Text>}
      </ScrollView>
    </TabScreenView>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: "white",
  },
});
