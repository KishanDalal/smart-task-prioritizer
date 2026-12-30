function calculatePriority(urgency, importance, estimatedEffort) {
  estimatedEffort = estimatedEffort <= 0 ? 1 : estimatedEffort;
  const E = 1 + 4 / estimatedEffort;

  return 0.45 * urgency + 0.35 * importance + 0.2 * E;
}

function compareTasks(firstTask, secondTask) {
  const prio1 = calculatePriority(
    firstTask.urgency,
    firstTask.importance,
    firstTask.estimatedEffort,
  );
  const prio2 = calculatePriority(
    secondTask.urgency,
    secondTask.importance,
    secondTask.estimatedEffort,
  );

  if (prio1 > prio2) {
    return -1;
  }

  if (prio1 < prio2) {
    return 1;
  }
  return 0;
}

function sortTasksByPriority(tasks) {
  const sortedTasks = tasks.toSorted(compareTasks);
  return sortedTasks;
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

function filterTasksByCompletion(tasks, completed) {
  return tasks.filter((task) => {
    return task.completed === completed;
  });
}

export {
  calculatePriority,
  createTask,
  sortTasksByPriority,
  filterTasksByCompletion,
};
