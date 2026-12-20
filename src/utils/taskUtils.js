export const STORAGE_KEY = 'taskora_tasks_v1';

export const FILTERS = {
  ALL: 'all',
  PENDING: 'pending',
  COMPLETED: 'completed',
};

/**
 * Generates a stable unique identifier, preferring crypto.randomUUID().
 */
export function generateTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Validates and normalizes tasks loaded from LocalStorage.
 * Discards malformed entries so invalid storage data never crashes the UI.
 */
export function sanitizeTasks(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof item.id === 'string' &&
        item.id.trim().length > 0 &&
        typeof item.title === 'string' &&
        item.title.trim().length > 0
    )
    .map((item) => ({
      id: item.id,
      title: item.title.trim(),
      description: typeof item.description === 'string' ? item.description.trim() : '',
      completed: Boolean(item.completed),
      createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
    }));
}

/**
 * Computes summary statistics and completion percentage from the task list.
 */
export function calculateTaskStats(tasks) {
  const total = tasks.length;
  const completed = tasks.reduce((count, task) => count + (task.completed ? 1 : 0), 0);
  const pending = total - completed;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  return { total, pending, completed, completionRate };
}

/**
 * Filters tasks according to the active tab.
 */
export function filterTasks(tasks, activeFilter) {
  switch (activeFilter) {
    case FILTERS.PENDING:
      return tasks.filter((task) => !task.completed);
    case FILTERS.COMPLETED:
      return tasks.filter((task) => task.completed);
    case FILTERS.ALL:
    default:
      return tasks;
  }
}

/**
 * Formats the current date for the header display.
 */
export function formatHeaderDate(date = new Date()) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);
}
