import type { ComponentType } from "react";
import { Part01 } from "./Part01/Part01";
import { Part02 } from "./Part02/Part02";

type Part = {
  id: string;
  title: string;
  Component?: ComponentType; // missing = not started yet
};

export const parts: Part[] = [
  { id: "1", title: "Part 1: useState Fundamentals", Component: Part01 },
  { id: "2", title: "Part 2: useEffect Basics", Component: Part02 },
  { id: "3", title: "Part 3: useEffect Advanced Patterns" },
  // ...4 to 7
];
