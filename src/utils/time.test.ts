import { describe, it, expect } from "vitest";
import { isOpen, nextFestival } from "./time";
import { periods, festivals } from "../data/temple";
describe("demonstration schedule", () => {
  it.each([
    ["00:29", false],
    ["00:30", true],
    ["05:30", false],
    ["12:40", true],
    ["14:30", false],
  ])("at %s UTC", (utc, open) =>
    expect(isOpen(new Date(`2026-12-05T${utc}:00Z`), periods)).toBe(open),
  );
  it("handles midnight crossings", () =>
    expect(
      isOpen(new Date("2026-12-05T19:30:00Z"), [
        { name: "Night", start: "23:00", end: "02:00" },
      ]),
    ).toBe(true));
});
it("skips expired sample festivals without reordering configuration", () => {
  expect(
    nextFestival(Date.parse(festivals[0].date), [...festivals].reverse()),
  ).toEqual(festivals[1]);
  expect(nextFestival(Infinity, festivals)).toBeUndefined();
});
