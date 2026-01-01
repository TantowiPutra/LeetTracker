export type Difficulty = "easy" | "medium" | "hard";
export type ProblemStatus = "todo" | "attempted" | "solved";
export type Category =
  | "array"
  | "string"
  | "dp"
  | "graph"
  | "tree"
  | "binary-search";

export type Problem = {
  title: string;
  difficulty: Difficulty;
  status: ProblemStatus;
  categories: Category[];
  text: string;
  solvedAt: string;
};
