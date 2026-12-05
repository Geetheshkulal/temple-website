export type Period = { name: string; start: string; end: string };
export type Story = { title: string; text: string; image: string };
export type Festival = Story & { date: string };
export type Panel =
  | { kind: "seva"; name: string }
  | { kind: "donate" | "directions" }
  | { kind: "photo"; index: number };
