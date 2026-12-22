import type { ComponentType } from "react";
import { Part01 } from "./Part01/Part01";
import { Part02 } from "./Part02/Part02";
import { Part03 } from "./Part03/Part03";

type Part = {
  id: string;
  title: string;
  Component?: ComponentType; // missing = not started yet
};

export const parts: Part[] = [
  { id: "1", title: "Part 1: useState Fundamentals", Component: Part01 },
  { id: "2", title: "Part 2: useEffect Basics", Component: Part02 },
  { id: "3", title: "Part 3: useEffect Advanced Patterns", Component: Part03 },
  { id: "4", title: "Part 4: Combining useState and useEffect" },
  { id: "5", title: "Part 5: useMemo & useCallback" },
  { id: "6", title: "Part 6: useRef" },
  { id: "7", title: "Part 7: useReducer, useContext & Custom Hooks" },
];
