function calculatePriority(urgency, importance, estimatedEffort) {
  estimatedEffort = estimatedEffort <= 0 ? 1 : estimatedEffort;
  const E = 1 + 4 / estimatedEffort;

  return 0.45 * urgency + 0.35 * importance + 0.2 * E;
}

function createTask(title, importance, urgency, estimatedEffort) {
  /// Validation
  validateRating(importance, "Importance");
  validateRating(urgency, "Urgency");
  validateTitle(title);

  return {
    title: title,
    importance: importance,
    urgency: urgency,
    estimatedEffort: estimatedEffort,
    completed: false,
  };
}

function validateRating(value, fieldName) {
  if (!Number.isInteger(value) || value < 1 || value > 5) {
    throw new Error(`${fieldName} must be a whole number between 1 and 5`);
  }
}

function validateTitle(title) {
  if (typeof title !== "string") {
    throw new Error("Title must be a non-empty string");
  }

  if (title.trim() === "") {
    throw new Error("Title must be a non-empty string");
  }
}

export { calculatePriority, createTask };
