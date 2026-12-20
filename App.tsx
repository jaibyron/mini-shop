import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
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

const Tab = createBottomTabNavigator();
const ShopStack = createNativeStackNavigator();
const ExercisesStack = createNativeStackNavigator<ExercisesStackParamList>();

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
  return (
    <Provider store={store}>
      <NavigationContainer>
        {/* Set default route to exercises */}
        <Tab.Navigator initialRouteName="exercises">
          <Tab.Screen
            name="Shop"
            component={ShopStackScreen}
            options={{
              headerShown: false,
              tabBarLabel: "Shop",
              tabBarIcon: ({ color, size, focused }) => (
                <Ionicons
                  name={focused ? "storefront" : "storefront-outline"}
                  size={size}
                  color={color}
                />
              ),
            }}
          />
          <Tab.Screen
            name="todo"
            component={TodoScreen}
            options={{
              title: "Todo List",
              tabBarLabel: "ToDo",
              tabBarIcon: ({ color, size, focused }) => (
                <Ionicons
                  name={focused ? "checkbox" : "checkbox-outline"}
                  size={size}
                  color={color}
                />
              ),
            }}
          />
          <Tab.Screen
            name="exercises"
            component={ExercisesStackScreen}
            options={{
              headerShown: false,
              tabBarLabel: "Exercises",
              tabBarIcon: ({ color, size, focused }) => (
                <Ionicons
                  name={focused ? "school" : "school-outline"}
                  size={size}
                  color={color}
                />
              ),
            }}
          />
        </Tab.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </Provider>
  );
}
