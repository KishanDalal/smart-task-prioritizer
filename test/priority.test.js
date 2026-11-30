import { describe, it, expect } from "vitest";
import { calculatePriority, createTask } from "../src/priority.js";

describe("calculatePriority", () => {
  it("calculates priority score", () => {
    const result = calculatePriority(2, 3, 60);

    expect(result).toBeCloseTo(2.1633, 3);
  });

  it("handles zero effort", () => {
    const result = calculatePriority(2, 3, 0);

    expect(result).toBeCloseTo(2.95, 2);
  });

  it("calculates the maximum priority score", () => {
    const result = calculatePriority(5, 5, 1);

    expect(result).toBeCloseTo(5, 2);
  });

  it("handles negative effort", () => {
    const result = calculatePriority(2, 3, -3);

    expect(result).toBeCloseTo(2.95, 2);
  });

  it("creates a new task", () => {
    const task = createTask("Study algorithms", 5, 4, 60);

    expect(task).toEqual({
      title: "Study algorithms",
      importance: 5,
      urgency: 4,
      estimatedEffort: 60,
      completed: false,
    });
  });

  it("rejects non-integer importance", () => {
    expect(() => createTask("Study", 3.5, 4, 60)).toThrow(
      "Importance must be a whole number between 1 and 5",
    );
  });

  it("rejects importance above 5", () => {
    expect(() => createTask("Study", 6, 4, 60)).toThrow(
      "Importance must be a whole number between 1 and 5",
    );
  });

  it("rejects importance below 1", () => {
    expect(() => createTask("Study", 0, 4, 60)).toThrow(
      "Importance must be a whole number between 1 and 5",
    );
  });

  it("rejects non-integer urgency", () => {
    expect(() => createTask("Study", 4, 3.5, 60)).toThrow(
      "Urgency must be a whole number between 1 and 5",
    );
  });

  it("rejects urgency above 5", () => {
    expect(() => createTask("Study", 4, 6, 60)).toThrow(
      "Urgency must be a whole number between 1 and 5",
    );
  });

  it("rejects empty title", () => {
    expect(() => createTask("", 4, 4, 60)).toThrow(
      "Title must be a non-empty string",
    );
  });

  it("rejects a whitespace-only title", () => {
    expect(() => createTask("   ", 4, 4, 60)).toThrow(
      "Title must be a non-empty string",
    );
  });

  it("rejects a non-string title", () => {
    expect(() => createTask(123, 4, 4, 60)).toThrow(
      "Title must be a non-empty string",
    );
  });
});
