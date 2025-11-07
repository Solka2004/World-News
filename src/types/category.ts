export type NewsApiCategory =
  | "business"
  | "entertainment"
  | "general"
  | "health"
  | "science"
  | "sports"
  | "technology";

export type Category = NewsApiCategory | "all";

export const categories: { id: Category; label: string }[] = [
  { id: "all", label: "All News" },
  { id: "technology", label: "Technology" },
  { id: "sports", label: "Sports" },
  { id: "health", label: "Health" },
  { id: "science", label: "Science" },
  { id: "business", label: "Business" },
  { id: "entertainment", label: "Entertainment" },
];
