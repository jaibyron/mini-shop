import { Alert, Pressable, StyleSheet, Text } from "react-native";

type MainHeadingProps = {
  text: string;
};

type SubHeadingProps = {
  text: string;
  detail?: string;
};

export function MainHeading({ text }: MainHeadingProps) {
  return <Text style={CommonStyles.mainHeading}>{text}</Text>;
}

export function SubHeading({ text, detail }: SubHeadingProps) {
  return (
    <Pressable
      disabled={!detail}
      onPress={() => {
        if (detail) showAlert(text, detail);
      }}
    >
      <Text style={CommonStyles.subHeading}>{text}</Text>
    </Pressable>
  );
}

export function showAlert(title: string, exerciseDetailText: string) {
  Alert.alert(
    `${title}`, // Title
    `${exerciseDetailText}`, // Body
    [
      {
        text: "OK",
        //onPress: () => console.log("Confirmed"),
      },
    ],
  );
}

type AppButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  colour?: string;
};

export function AppButton({
  title,
  onPress,
  disabled = false,
  colour = "red",
}: AppButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      android_ripple={{ color: "rgba(255,255,255,0.3)" }}
      style={({ pressed }) => [
        CommonStyles.button,
        { backgroundColor: disabled ? "grey" : colour },
        pressed && { opacity: 0.6 },
      ]}
    >
      <Text style={CommonStyles.buttonText}>{title}</Text>
    </Pressable>
  );
}

export const CommonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  mainHeading: {
    fontSize: 20,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
  subHeading: {
    fontSize: 16,
    fontWeight: "500",
    textDecorationLine: "underline",
  },
  borderedView: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#565454f2",
    padding: 16,
    backgroundColor: "#e1d4d4",
    marginVertical: 16,
  },
  button: {
    flex: 1,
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
  multiLineTextInput: {
    padding: 10,
    minHeight: 80,
    // Android centres multiline text vertically by default; iOS starts at the top.
    textAlignVertical: "top",
    borderColor: "#000",
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: "white",
  },
  textInput: {
    minHeight: 40,
    padding: 8,
    marginHorizontal: 16,
    borderWidth: 1,
    backgroundColor: "white",
    borderRadius: 8,
  },
});
