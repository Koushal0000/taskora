import { ClipboardList, CheckCircle2, Clock, Plus } from 'lucide-react';
import { FILTERS } from '../utils/taskUtils';

export default function EmptyState({ activeFilter, hasAnyTasks, onAddTask, onShowAll }) {
  let Icon = ClipboardList;
  let title = 'A fresh start.';
  let description = 'Add your first task and make today productive.';
  let actionLabel = 'Add Task';
  let onAction = onAddTask;

  if (hasAnyTasks && activeFilter === FILTERS.PENDING) {
    Icon = CheckCircle2;
    title = 'All caught up.';
    description = 'Every task is completed. Enjoy the momentum or add a new one.';
    actionLabel = 'Add Task';
    onAction = onAddTask;
  } else if (hasAnyTasks && activeFilter === FILTERS.COMPLETED) {
    Icon = Clock;
    title = 'No completed tasks yet.';
    description = 'Check off a task as you finish it and it will appear here.';
    actionLabel = 'View All Tasks';
    onAction = onShowAll;
  } else if (!hasAnyTasks && activeFilter === FILTERS.PENDING) {
    Icon = ClipboardList;
    title = 'A fresh start.';
    description = 'You have no pending tasks yet. Add your first task to get moving.';
  } else if (!hasAnyTasks && activeFilter === FILTERS.COMPLETED) {
    Icon = ClipboardList;
    title = 'A fresh start.';
    description = 'Add your first task and check it off when you are done.';
  }

  const isSuccessTone = hasAnyTasks && activeFilter === FILTERS.PENDING;

  return (
    <div className="animate-task-in flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-subtle bg-card px-6 py-12 text-center sm:py-14">
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
          isSuccessTone
            ? 'bg-emerald-50 text-success'
            : 'bg-lavender-soft text-indigo-primary'
        }`}
        aria-hidden="true"
      >
        <Icon className="h-7 w-7" strokeWidth={1.8} />
      </div>

      <h3 className="font-heading mt-4 text-lg font-semibold text-ink-primary">
        {title}
      </h3>
      <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-ink-secondary">
        {description}
      </p>

      <button
        type="button"
        onClick={onAction}
        className="focus-ring mt-5 inline-flex items-center gap-1.5 rounded-xl bg-indigo-primary px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-indigo-500/20 transition-all duration-150 hover:bg-indigo-hover active:scale-[0.98]"
      >
        {onAction === onAddTask && <Plus className="h-4 w-4" strokeWidth={2.2} />}
        <span>{actionLabel}</span>
      </button>
    </div>
  );
}
