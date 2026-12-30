import { useEffect, useState } from "react";
import { Platform, type ImageSourcePropType } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import {
  createNativeBottomTabNavigator,
  type NativeBottomTabIcon,
} from "@react-navigation/bottom-tabs/unstable";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { Provider } from "react-redux";
import { store } from "./store";
import ProductsScreen from "./screens/ProductsScreen";
import CartScreen from "./screens/CartScreen";
import ShoppingBasket from "./components/ShoppingBasket";
import TodoScreen from "./screens/TodoScreen";
import ExercisesScreen from "./components/Exercises/ExercisesScreen";
import ExerciseDetailScreen from "./components/Exercises/ExerciseDetailScreen";
import { ExercisesStackParamList } from "./types/navigation";

// The native tab bar: the real UITabBar on iOS (Liquid Glass on iOS 26)
// and the Material bottom navigation bar on Android. It comes from an
// "unstable" entry point, so its API may change in later versions.
const Tab = createNativeBottomTabNavigator();
const ShopStack = createNativeStackNavigator();
const TodoStack = createNativeStackNavigator();
const ExercisesStack = createNativeStackNavigator<ExercisesStackParamList>();

// Native tab icons can't be React components. iOS uses SF Symbols (the
// system icon set). Android needs images, so these Ionicons are rendered
// to images once at startup.
const ANDROID_ICONS = ["storefront", "checkbox", "school"] as const;

function useAndroidTabIcons() {
  const [icons, setIcons] = useState<(ImageSourcePropType | null)[]>([]);

  useEffect(() => {
    if (Platform.OS !== "android") return;
    Promise.all(
      ANDROID_ICONS.map((name) => Ionicons.getImageSource(name, 24, "black")),
    ).then(setIcons);
  }, []);

  return icons;
}

function tabIcon(
  sfSymbol: { normal: string; selected: string },
  androidIcon: ImageSourcePropType | null | undefined,
) {
  if (Platform.OS === "ios") {
    return ({ focused }: { focused: boolean }) =>
      ({
        type: "sfSymbol",
        name: focused ? sfSymbol.selected : sfSymbol.normal,
      }) as NativeBottomTabIcon;
  }
  // Until the images are ready the tab shows its label only.
  return androidIcon
    ? ({ type: "image", source: androidIcon } as NativeBottomTabIcon)
    : undefined;
}

function ShopStackScreen() {
  return (
    <ShopStack.Navigator>
      <ShopStack.Screen
        name="ProductsList"
        component={ProductsScreen}
        options={{
          title: "Thanos Mini-Mart",
          headerLeft: () => <ShoppingBasket />,
        }}
      />
      <ShopStack.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: "Your Cart",
        }}
      />
    </ShopStack.Navigator>
  );
}

// Native tabs don't show a header by default, so ToDo gets its own stack
// for its "Todo List" header, the same as the other two tabs.
function TodoStackScreen() {
  return (
    <TodoStack.Navigator>
      <TodoStack.Screen
        name="TodoList"
        component={TodoScreen}
        options={{ title: "Todo List" }}
      />
    </TodoStack.Navigator>
  );
}

function ExercisesStackScreen() {
  return (
    <ExercisesStack.Navigator>
      <ExercisesStack.Screen
        name="Exercises"
        component={ExercisesScreen}
        options={{
          title: "Exercises",
        }}
      />
      <ExercisesStack.Screen
        name="ExerciseDetail"
        component={ExerciseDetailScreen}
        options={({ route }) => ({
          title: route.params.title,
          headerBackButtonDisplayMode: "minimal",
        })}
      />
    </ExercisesStack.Navigator>
  );
}

export default function App() {
  const [shopIcon, todoIcon, exercisesIcon] = useAndroidTabIcons();

  return (
    <Provider store={store}>
      <NavigationContainer>
        {/* Set default route to exercises */}
        <Tab.Navigator initialRouteName="exercises">
          <Tab.Screen
            name="Shop"
            component={ShopStackScreen}
            options={{
              tabBarLabel: "Shop",
              tabBarIcon: tabIcon(
                { normal: "storefront", selected: "storefront.fill" },
                shopIcon,
              ),
            }}
          />
          <Tab.Screen
            name="todo"
            component={TodoStackScreen}
            options={{
              tabBarLabel: "ToDo",
              tabBarIcon: tabIcon(
                { normal: "checkmark.square", selected: "checkmark.square.fill" },
                todoIcon,
              ),
            }}
          />
          <Tab.Screen
            name="exercises"
            component={ExercisesStackScreen}
            options={{
              tabBarLabel: "Exercises",
              tabBarIcon: tabIcon(
                { normal: "graduationcap", selected: "graduationcap.fill" },
                exercisesIcon,
              ),
            }}
          />
        </Tab.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </Provider>
  );
}
