/** Sealed Market's feedback form: the type decides which fields it asks for. */
export const feedbackKinds = [
  {
    name: "Missing item",
    fields: ["Item name", "Expansion or set", "Card number", "Reference link"],
  },
  {
    name: "Wrong price",
    fields: ["Correct price", "Source link", "Additional notes"],
  },
  {
    name: "General feedback",
    fields: ["Bug, feature or improvement", "Title", "Description"],
  },
];
