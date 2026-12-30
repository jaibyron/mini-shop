import { Platform, type ViewProps } from "react-native";
import { SafeAreaView } from "react-native-screens/experimental";

/**
 * The root view for a screen inside the native bottom tabs.
 *
 * On Android the native tab bar is drawn on top of the screen, so without
 * bottom padding the end of a scrolling list is hidden behind it. This
 * SafeAreaView (from react-native-screens, not react-native-safe-area-context)
 * knows the tab bar's height and pads the bottom by exactly that much.
 *
 * On iOS the bottom edge is left alone. The Liquid Glass tab bar is meant to
 * float over the content, and the navigator already adds space to the end
 * of scroll views so they can scroll clear of it.
 *
 * Left and right are padded on both platforms (for landscape notches), as
 * the screens' previous SafeAreaView edges={["left", "right"]} did.
 *
 * Note: this SafeAreaView is exported from react-native-screens' experimental
 * entry point, so its API may change in a future version.
 */
export function TabScreenView(props: ViewProps) {
  return (
    <SafeAreaView
      {...props}
      edges={{ left: true, right: true, bottom: Platform.OS === "android" }}
    />
  );
}
