import { ScrollView, Text } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { ExercisesStackParamList } from "../../types/navigation";
import { CommonStyles } from "./Common";
import { Part01 } from "./Part01/Part01";
import { parts } from "./parts";

type Props = NativeStackScreenProps<ExercisesStackParamList, "ExerciseDetail">;

export default function ExerciseDetailScreen({ route }: Props) {
  const part = parts.find((p) => p.id === route.params.id);
  const Component = part?.Component;

  return (
    <ScrollView
      style={CommonStyles.container}
      automaticallyAdjustKeyboardInsets
    >
      {Component ? <Component /> : <Text>Coming soon</Text>}
    </ScrollView>
  );
}
