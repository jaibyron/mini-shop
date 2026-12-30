# Learning React Native (from Flutter)

Questions asked while building this repo, with short answers and examples, grouped by topic.
Topics are in a rough learning order: earlier ones are needed for later ones.

## Contents

**Stage 1: Foundations**

1. [JavaScript and TypeScript](#1-javascript-and-typescript)
2. [React Fundamentals and Rendering](#2-react-fundamentals-and-rendering)
3. [Hooks and State Management](#3-hooks-and-state-management)
4. [Component Architecture and Composition](#4-component-architecture-and-composition)

**Stage 2: Building apps**

5. [UI Development, Layout and Styling](#5-ui-development-layout-and-styling)
6. [Navigation and Routing](#6-navigation-and-routing)
7. [API Integration and Async State](#7-api-integration-and-async-state)
8. [Application Architecture](#8-application-architecture)

**Stage 3: Going deeper**

9. [React 19 Features](#9-react-19-features)
10. [Performance Optimisation](#10-performance-optimisation)
11. [Expo Ecosystem](#11-expo-ecosystem)
12. [Native Device Capabilities](#12-native-device-capabilities)
13. [Platform-Specific Development (iOS and Android)](#13-platform-specific-development-ios-and-android)
14. [React Native Architecture](#14-react-native-architecture)

**Stage 4: Quality and shipping**

15. [Debugging and Development Tools](#15-debugging-and-development-tools)
16. [Testing and TDD](#16-testing-and-tdd)
17. [Build, Deployment and Release Management](#17-build-deployment-and-release-management)

---

## Stage 1: Foundations

### 1. JavaScript and TypeScript

_Covers: language features, async/await and promises, modules, TypeScript types, advanced types and generics._

#### What is hoisting, and should components be function declarations or `const` arrow functions?

Function declarations are hoisted: the whole function is available anywhere in its file, even above where it's written. A `const` arrow function only exists from the line it's defined on, and using it earlier throws an error. For components, both work. Function declarations are the common choice for components, because the file can read top-down (main component first, helpers below). Whichever you pick, be consistent.

**Flutter:** Dart has no equivalent problem: top-level functions and classes can be used anywhere in the file.

```tsx
export function Screen() {
  return <Heading text="Hi" />; // fine: Heading is hoisted
}

function Heading({ text }: { text: string }) {
  return <Text>{text}</Text>;
}

// const Heading = ({ text }) => ... would only work if defined above Screen's first render
```

#### Why `parts.ts` and not `parts.tsx`?

The `.tsx` extension is only needed when a file contains JSX (`<Something />`). `parts.ts` holds data and references to components (`Component: Part01`) but never writes JSX, so `.ts` is enough. Using `.tsx` would also work; `.ts` just signals "no UI markup here".

#### What's the difference between `[key]` and `key` in an object literal?

`key: value` creates a property literally named `"key"`. `[key]: value` (a computed property name) evaluates the variable `key` and uses its value as the property name. Reading works the same way: `obj.key` vs `obj[key]`.

**Flutter:** Dart map literals always evaluate the key, so Dart's `{key: text}` behaves like JS's `{ [key]: text }`.

```tsx
const key = "firstname";
({ key: "Yusuf" });   // { key: "Yusuf" }
({ [key]: "Yusuf" }); // { firstname: "Yusuf" }
```

#### How does `{ ...prev, [key]: text }` update one field of an object?

`...prev` (spread) copies every property of `prev` into a new object, then `[key]: text` sets one property, overwriting the copied value. The result is a new object, which React needs to notice the change. Changing the old object in place wouldn't trigger a re-render.

**Flutter:** like `copyWith`, or the map spread `{...values, key: text}`.

```tsx
setValues((prev) => ({ ...prev, [key]: text }));
// prev = { firstname: "Yusuf", lastname: "Byron" }, key = "firstname", text = "Yusufa"
// → { firstname: "Yusufa", lastname: "Byron" }
```

#### What do `flatMap` and `Object.fromEntries` do?

`flatMap` maps each item to an array and joins the results into one flat array. `Object.fromEntries` turns a list of `[key, value]` pairs into an object. Together they turn nested form pages into one flat object of values.

**Flutter:** `flatMap` is `expand`; `Object.fromEntries` is `Map.fromEntries`.

```tsx
const values = Object.fromEntries(
  formPages.flatMap((page) => page.fields.map((f) => [f.key, f.value])),
);
// → { firstname: "", lastname: "", email: "", ... }
```

#### Why does TypeScript say "Property 'q' does not exist on type 'never'"?

`useState(null)` makes TypeScript infer the state's type from `null` alone, so it can never hold anything else, and properties on it don't exist. Give the type explicitly.

**Flutter:** like declaring `Quote? quote;` rather than relying on inference from `null`.

```tsx
type Quote = { id: number; quote: string; author: string };
const [quote, setQuote] = useState<Quote | null>(null);
```

#### What's the difference between `setTimeout` and `setInterval`?

`setTimeout` runs a function once after a delay; `setInterval` runs it repeatedly at that interval until cleared. In effects, a `setTimeout` that re-arms on each state change is often easier to stop at a condition (like reaching 0) than an interval.

**Flutter:** `Timer(duration, fn)` vs `Timer.periodic(duration, fn)`.

```tsx
const id = setTimeout(() => console.log("once"), 1000);
clearTimeout(id);

const id2 = setInterval(() => console.log("every second"), 1000);
clearInterval(id2);
```

---

### 2. React Fundamentals and Rendering

_Covers: components, props, JSX, what triggers a re-render, reconciliation, keys, StrictMode._

#### Why does a component take one props object instead of positional parameters?

React always calls a component with a single argument: an object containing all its props. Writing `function SubHeading(text, detail)` makes `text` the whole props object, which causes errors like "Objects are not valid as a React child". Destructure the object instead.

**Flutter:** like a widget constructor with named parameters: `SubHeading(text: 'Hi', detail: '...')`.

```tsx
type SubHeadingProps = { text: string; detail?: string };

export function SubHeading({ text, detail }: SubHeadingProps) {
  return <Text>{text}</Text>;
}

<SubHeading text="Exercise 1" detail="Build a counter" />;
```

#### Should I define a `Props` type for every component?

Yes, once a component takes props. A named type (`MainHeadingProps`) documents the component, gives autocomplete where it's used, and is easy to export and reuse. An inline type (`{ text }: { text: string }`) is fine for tiny private components.

#### What does "Objects are not valid as a React child" mean?

You tried to render an object directly inside JSX. `<Text>` can only render strings, numbers and other elements, so render the object's fields instead.

```tsx
<Text>{quote}</Text>;                               // error: quote is { quote, author }
<Text>"{quote.quote}" - {quote.author}</Text>;      // fine
```

---

### 3. Hooks and State Management

_Covers: useState, useEffect, useRef, useReducer, custom hooks, Context (including dependency injection through Context), Redux Toolkit._

#### When should I use the functional form of a state setter?

Use `setX((prev) => ...)` when the new value is calculated from the old one (counters, toggles, appending to a list). It always starts from the latest state, even if several updates are queued or the code runs later (in a timer). When an event already gives you the new value, like a Switch or TextInput, just pass that value.

**Flutter:** in Flutter the field is already up to date inside `setState`, so this problem doesn't exist; in React, `count` is a snapshot from the current render.

```tsx
setCount((prev) => prev + 1);          // calculated from the old value
onValueChange={(value) => setIsOn(value)} // the event gives the new value
```

#### When does a `useEffect` cleanup function run?

Before the effect runs again (because a dependency changed), and when the component unmounts. So each run cleans up after the previous one: clearing its timer, aborting its request, or removing its listener.

**Flutter:** like cancelling the old timer in `didUpdateWidget` and again in `dispose()`.

```tsx
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id); // runs before the next effect and on unmount
}, [isRunning]);
```

#### Why didn't my countdown stop at 0?

The effect only listed `[isRunning]` as a dependency, so it never re-ran when `seconds` changed and couldn't see it reach 0. Re-arm a `setTimeout` on every tick and include `seconds` in the dependencies, so the effect can check for 0 each time.

```tsx
useEffect(() => {
  if (!isRunning) return;
  if (seconds === 0) {
    setIsRunning(false);
    return;
  }
  const id = setTimeout(() => setSeconds((s) => s - 1), 1000);
  return () => clearTimeout(id);
}, [isRunning, seconds]);
```

#### What does "derive, don't sync" mean?

If a value can be calculated from existing state, calculate it during render instead of storing it in more state and keeping it updated with an effect. A derived value can never get out of step.

**Flutter:** like a getter on your State class instead of an extra field.

```tsx
// Syncing (avoid): an extra state plus an effect to keep it right
const [isComplete, setIsComplete] = useState(false);

// Deriving: worked out on every render
const isComplete = hasStarted && seconds === 0;
```

#### Why extract code into a custom hook, such as `useDebounce`?

To give a piece of state-plus-effect logic a name, reuse it across components, test it on its own, and keep components short. A custom hook shares logic, not state: each component that calls it gets its own copy of the state.

**Flutter:** a bit like a mixin or a reusable controller class.

```tsx
function useDebounce<T>(value: T, delay: number) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

const debouncedQuery = useDebounce(query, 500);
```

#### How would I make one theme apply to the whole app?

Put the theme in Context: a `ThemeProvider` at the root holds the state, and a `useTheme()` hook reads it anywhere below. Default to the device setting with `useColorScheme()`. This is Exercise 36.

**Flutter:** `Theme.of(context)` with a `ThemeData` set on `MaterialApp`.

```tsx
const ThemeContext = createContext<{ isDark: boolean; toggle: () => void } | null>(null);

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used inside ThemeProvider");
  return value;
}
```

---

### 4. Component Architecture and Composition

_Covers: splitting components, children and render props, controlled vs uncontrolled components, lifting state up._

#### How does `onValueChange={setIsPolling}` toggle the Switch without flipping it myself?

The Switch works out the new value and passes it to `onValueChange`. Passing the setter directly means the Switch calls `setIsPolling(newValue)` for you. Your state still controls the Switch through `value`, so it's a controlled component.

**Flutter:** `Switch(value: isPolling, onChanged: (v) => setState(() => isPolling = v))`.

```tsx
<Switch value={isPolling} onValueChange={setIsPolling} />
// same as onValueChange={(newValue) => setIsPolling(newValue)}
```

#### Should a helper function go inside the component or at file level?

Inside the component if it uses props, state or other hooks (like `handleStart`). At file level if it doesn't (like `formattedTime`): it isn't recreated on every render, it's easy to test, and it can be reused.

**Flutter:** a method on the State class vs a private top-level function.

```tsx
function formattedTime(seconds: number) { /* pure: file level */ }

export function Exercise10() {
  const [seconds, setSeconds] = useState(0);
  function handleStart() { setSeconds(10); } // uses state: inside
}
```

---

## Stage 2: Building apps

### 5. UI Development, Layout and Styling

_Covers: Flexbox, StyleSheet, core components (View, Text, ScrollView, FlatList), safe areas, keyboard handling, theming._

#### Why does `@expo/ui`'s `Host` need `flex: 1`, and what's its "sibling"?

`Host` wraps native SwiftUI or Jetpack Compose views, and React Native's layout can't see their size, so without a size it collapses to nothing. `flex: 1` tells it to fill the available space. A sibling is another child of the same parent. Siblings with `flex` values share the free space in proportion: `flex: 2` and `flex: 1` split it two-thirds and one-third.

**Flutter:** `Expanded(flex: 2, child: ...)` next to `Expanded(flex: 1, child: ...)`.

```tsx
<View style={{ flex: 1 }}>
  <Host style={{ flex: 2 }}>{/* native list */}</Host>
  <View style={{ flex: 1 }} /> {/* sibling: gets the remaining third */}
</View>
```

#### How do I restrict a TextInput to numbers?

Use a numeric keyboard, and also filter the text in `onChangeText`, because the keyboard alone doesn't stop pasted text.

**Flutter:** `keyboardType: TextInputType.number` plus `FilteringTextInputFormatter.digitsOnly`.

```tsx
<TextInput
  keyboardType="number-pad"
  value={text}
  onChangeText={(t) => setText(t.replace(/[^0-9]/g, ""))}
/>
```

#### How do I set a style conditionally, and where should button styles go?

`${...}` only works inside backtick strings; in a style, use a normal object with a ternary. Put the button's look (background, padding, border) on the `Pressable`, and only text styles (colour, weight) on the `Text` inside it, so the whole button area responds to taps.

```tsx
<Pressable style={[styles.button, { backgroundColor: isRunning ? "red" : "grey" }]}>
  <Text style={styles.buttonText}>Start</Text>
</Pressable>
```

---

### 6. Navigation and Routing

_Covers: React Navigation (stacks, tabs, typed params), Expo Router, deep linking._

#### Why is `Exercises: undefined` in the stack's param list?

The param list maps each screen name to the params it takes. `undefined` means the screen takes no params, so `navigation.navigate("Exercises")` needs no second argument. `ExerciseDetail` takes `{ id, title }`, so TypeScript requires them.

**Flutter:** like a route with no arguments vs one whose constructor requires them.

```tsx
export type ExercisesStackParamList = {
  Exercises: undefined;
  ExerciseDetail: { id: string; title: string };
};

navigation.navigate("ExerciseDetail", { id: "1", title: "Part 1" });
```

#### How should one detail screen handle many different pages?

Use a lookup table: a list (`parts.ts`) maps each id to its component, and the screen finds the entry and renders it, with a fallback for pages not built yet. Adding a page means adding one entry, with no `switch` to update.

**Flutter:** a `Map<String, WidgetBuilder>`.

```tsx
const part = parts.find((p) => p.id === route.params.id);
const Component = part?.Component;
return Component ? <Component /> : <Text>Coming soon</Text>;
```

#### How do I hide the previous screen's title on the back button?

Set `headerBackButtonDisplayMode: "minimal"` in the screen's options, which shows just the arrow.

```tsx
<Stack.Screen name="ExerciseDetail" options={{ headerBackButtonDisplayMode: "minimal" }} />
```

#### Why didn't my tab bar have the iOS 26 Liquid Glass look?

`createBottomTabNavigator` draws its tab bar with JavaScript views, so iOS doesn't treat it as a tab bar and never applies the system styling. `createNativeBottomTabNavigator` (from `@react-navigation/bottom-tabs/unstable`) uses the real native tab bar. Its icons must be SF Symbols (iOS) or images, not components. Headers from `createNativeStackNavigator` were already native.

**Flutter:** Flutter's `NavigationBar` has the same limitation, because Flutter draws it too.

```tsx
const Tab = createNativeBottomTabNavigator();

<Tab.Screen
  name="exercises"
  component={ExercisesStackScreen}
  options={{ tabBarIcon: { type: "sfSymbol", name: "graduationcap" } }}
/>;
```

#### Why does the native tab bar cover content on Android?

On Android the native tab bar is drawn on top of the screen (like a Flutter `Stack`), and the screen fills the whole area, so the end of a scroll view is hidden behind it. On iOS, scroll views get extra space automatically. On Android the screen must pad itself, which `TabScreenView` does with react-native-screens' `SafeAreaView`.

```tsx
<SafeAreaView edges={{ left: true, right: true, bottom: Platform.OS === "android" }}>
  {/* screen content */}
</SafeAreaView>
```

---

### 7. API Integration and Async State

_Covers: fetch, loading and error states, cancellation and race conditions, polling, caching, persistence (AsyncStorage)._

#### What is the fetch race condition, and how does `AbortController` fix it?

If you start a new request before the previous one finishes, a slow older response can arrive last and overwrite the newer one. Create an `AbortController` in the effect and abort it in the cleanup: each new request cancels the previous one. The gotcha only shows when responses can arrive out of order, so the exercise uses `dummyjson.com/quotes/random?delay=...` with a random delay.

**Flutter:** `FutureBuilder` ignores an old Future when you give it a new one; otherwise you'd track a request id.

```tsx
useEffect(() => {
  const controller = new AbortController();
  fetch(url, { signal: controller.signal })
    .then((r) => r.json())
    .then(setQuote)
    .catch((e) => {
      if (!controller.signal.aborted) console.error(e);
    });
  return () => controller.abort();
}, [reloadKey]);
```

#### Why is a cancelled request logged as `Error: fetch failed: FetchRequestCanceledException`?

Expo's fetch reports cancellation as a plain `Error`, not the standard `AbortError`, so checking `e.name === "AbortError"` doesn't catch it. Check `controller.signal.aborted` instead, which works whatever the error looks like.

#### How do I show a spinner while loading?

Keep a `loading` state: set it to `true` when a request starts and `false` when it finishes (only if it wasn't aborted), and render `ActivityIndicator` while it's true.

**Flutter:** `CircularProgressIndicator` while a `FutureBuilder` is waiting.

```tsx
{loading ? <ActivityIndicator size="large" /> : quote && <Text>{quote.quote}</Text>}
```

#### How do I log the HTTP status and errors?

`fetch` only rejects on network failure; a 404 or 500 still resolves. Check `response.ok` and throw, so it reaches your `catch`.

```tsx
fetch(url)
  .then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .catch((e) => console.error("Request failed:", e));
```

#### How do I add a timeout to a fetch?

`AbortSignal.timeout(ms)` aborts automatically after a delay. To combine it with your own controller (for cleanup), use `AbortSignal.any`.

**Flutter:** `http.get(url).timeout(Duration(seconds: 5))`.

```tsx
const controller = new AbortController();
fetch(url, { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(5000)]) });
```

#### Why did my AsyncStorage counter reset to 0 when the app opened?

The save effect ran on the first render, before loading finished, and wrote the starting `0` over the stored value. Track whether loading has finished (`isHydrated`) and skip saving until then.

**Flutter:** the same issue as saving in `initState` before an async `SharedPreferences` read completes.

```tsx
const [isHydrated, setIsHydrated] = useState(false);

useEffect(() => {
  AsyncStorage.getItem("count")
    .then((v) => v && setCount(parseInt(v)))
    .finally(() => setIsHydrated(true));
}, []);

useEffect(() => {
  if (!isHydrated) return;
  AsyncStorage.setItem("count", String(count));
}, [count, isHydrated]);
```

---

### 8. Application Architecture

_Covers: folder structure, separating UI from logic, where state should live, scaling a codebase._

---

## Stage 3: Going deeper

### 9. React 19 Features

_Covers: useEffectEvent, use, Actions and useActionState, useOptimistic, React Compiler, and when each helps in practice._

---

### 10. Performance Optimisation

_Covers: memoisation (useMemo, useCallback, React.memo), list performance, avoiding unnecessary renders, profiling._

---

### 11. Expo Ecosystem

_Covers: Expo Go vs development builds, Expo SDK modules, config (app.json), EAS, SDK upgrades._

#### How do I run the app on my iPhone without developer certificates?

Install Expo Go from the App Store, run `npm start`, and scan the QR code with the Camera app. The project's SDK version must match the Expo Go version, which is why this project was upgraded to SDK 58.

#### Why does Expo say "No development build is installed" or "android.package is not found"?

With `expo-dev-client` installed, `expo start` assumes you want a development build (your own native build of the app) rather than Expo Go. To open one, Expo needs the app's ID: `ios.bundleIdentifier` or `android.package` in app.json. Add `--go` to use Expo Go instead, or remove `expo-dev-client` if you don't use development builds.

```json
"scripts": {
  "start": "expo start --go",
  "android": "expo start --go --android"
}
```

#### Why did `@expo/ui`'s ListItem layout break in Expo Go?

The `@expo/ui` JavaScript package and the native code inside Expo Go were different versions, and a prop had been renamed between them. In Expo Go, the native side is fixed by the Expo Go version, so libraries must match the SDK. `npx expo install` picks matching versions, and `npx expo install --fix` corrects mismatches.

---

### 12. Native Device Capabilities

_Covers: camera, location, notifications, sensors, file system, permissions._

---

### 13. Platform-Specific Development (iOS and Android)

_Covers: Platform.OS and Platform.select, .ios/.android files, platform UI differences, native look and feel._

#### Why does my countdown freeze when the app is in the background?

iOS suspends apps shortly after they're backgrounded (the simulator can keep running for a while; a real iPhone freezes). A timer that counts ticks stops counting. Store the end time and work out the remaining time from the clock on each tick, so it's correct when the app resumes. Exercise 40 adds an `AppState` listener for this.

**Flutter:** the same applies to `Timer.periodic`; Flutter's `WidgetsBindingObserver` is the equivalent of `AppState`.

```tsx
const endTime = Date.now() + seconds * 1000;
// on each tick:
const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
```

---

### 14. React Native Architecture

_Covers: the New Architecture (Fabric, TurboModules, JSI), the JavaScript and native threads, native modules._

---

## Stage 4: Quality and shipping

### 15. Debugging and Development Tools

_Covers: React Native DevTools, logging, type checking (tsc), linting, VS Code setup._

#### What does `npx tsc --noEmit` do?

It runs the TypeScript compiler as a type checker only: it reports type errors without writing any files. Metro (React Native's bundler) strips types without checking them, so the app runs even with type errors, and this is the step that catches them.

**Flutter:** like `flutter analyze` for type errors, except Dart won't run code with type errors at all.

```json
"scripts": { "typecheck": "tsc --noEmit" }
```

#### Why weren't VS Code's import suggestions working?

The project's `.vscode/settings.json` had `"js/ts.suggest.enabled": false`. Workspace settings override your User settings, so it switched suggestions off in this project even though they were on globally. Removing the line fixed it.

#### Why doesn't the keyboard appear when a TextInput is focused in the iOS Simulator?

The simulator treats your Mac's keyboard as a hardware keyboard and hides the on-screen one. Press **⌘K** to toggle the software keyboard (I/O → Keyboard), or **⇧⌘K** to disconnect the hardware keyboard.

#### What are AGENTS.md and CLAUDE.md for?

They're instructions for AI coding agents, loaded at the start of every session. Claude Code reads `CLAUDE.md`; other tools read `AGENTS.md`; this repo's `CLAUDE.md` imports `AGENTS.md` with `@AGENTS.md`. Typical contents: commands to run, a project map, conventions, things to avoid, how you like to work, and version-specific warnings. Keep them short and specific to things the code can't tell an agent.

#### How do I change my last commit's message?

`git commit --amend -m "new message"` rewrites the last commit. If you've already pushed it, you'll need `git push --force-with-lease`, so avoid amending commits others may have pulled.

---

### 16. Testing and TDD

_Covers: Jest, React Native Testing Library, testing hooks, mocking, end-to-end tests (Maestro, Detox)._

#### Why can scripts tap the Android emulator but not the iOS Simulator?

Android's `adb` includes `adb shell input tap x y` and `swipe` commands. Apple's `xcrun simctl` has no touch commands; Apple's supported route is XCUITest. Tools like Maestro work on both platforms and find elements by their text.

```yaml
# Maestro flow
- launchApp
- tapOn: "Part 1: useState Fundamentals"
- scrollUntilVisible:
    element: "Exercise 6: Quantity Selector"
```

---

### 17. Build, Deployment and Release Management

_Covers: EAS Build and Submit, signing, app store releases, over-the-air updates, versioning._

#### How do I make a native iOS build?

`npx expo run:ios` generates the native `ios` project (prebuild), builds it with Xcode, and installs it on the simulator. Add `--device` to pick a connected iPhone, which needs a signing team set up in Xcode. For release builds in the cloud, use EAS Build (`eas build --platform ios`).
