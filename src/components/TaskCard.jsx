import { Check, Pencil, Trash2 } from 'lucide-react';

export default function TaskCard({
  task,
  isRemoving,
  onToggle,
  onEdit,
  onDelete,
}) {
  const checkboxId = `task-toggle-${task.id}`;

  return (
    <li
      className={`group flex items-start gap-3.5 rounded-2xl border bg-card px-4 py-3.5 shadow-card transition-all duration-200 sm:px-5 sm:py-4 ${
        isRemoving ? 'animate-task-out' : 'animate-task-in'
      } ${
        task.completed
          ? 'border-border-subtle/80 bg-slate-50/60 hover:border-border-subtle'
          : 'border-border-subtle hover:border-indigo-primary/30 hover:shadow-card-hover'
      }`}
    >
      {/* Accessible completion checkbox with generous touch target */}
      <label
        htmlFor={checkboxId}
        className="relative -m-1.5 mt-[-4px] flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
      >
        <input
          id={checkboxId}
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={
            task.completed
              ? `Mark "${task.title}" as incomplete`
              : `Mark "${task.title}" as complete`
          }
          className="peer sr-only"
        />
        <span
          className={`flex h-5 w-5 items-center justify-center rounded-md border-[1.75px] transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-primary peer-focus-visible:ring-offset-2 ${
            task.completed
              ? 'animate-check-pop border-success bg-success text-white'
              : 'border-slate-300 bg-white text-transparent group-hover:border-indigo-primary/70'
          }`}
        >
          <Check className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden="true" />
        </span>
      </label>

      {/* Task content */}
      <div className="min-w-0 flex-1 pt-0.5">
        <p
          className={`break-words text-[0.95rem] leading-snug font-medium transition-colors duration-200 ${
            task.completed
              ? 'text-ink-secondary line-through decoration-slate-400/70'
              : 'text-ink-primary'
          }`}
        >
          {task.title}
        </p>

        {task.description && (
          <p
            className={`mt-1 whitespace-pre-line break-words text-[0.84rem] leading-relaxed transition-colors duration-200 ${
              task.completed
                ? 'text-slate-400 line-through decoration-slate-300'
                : 'text-ink-secondary'
            }`}
          >
            {task.description}
          </p>
        )}
      </div>

      {/* Action buttons: always reachable on touch devices, crisp hover feedback on desktop */}
      <div className="flex shrink-0 items-center gap-1 pt-0.5 sm:gap-1.5">
        <button
          type="button"
          onClick={() => onEdit(task)}
          aria-label={`Edit task: ${task.title}`}
          title="Edit task"
          className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg text-ink-secondary transition-colors duration-150 hover:bg-lavender-soft hover:text-indigo-primary active:scale-95 sm:h-8 sm:w-8"
        >
          <Pencil className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onDelete(task)}
          aria-label={`Delete task: ${task.title}`}
          title="Delete task"
          className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg text-ink-secondary transition-colors duration-150 hover:bg-red-50 hover:text-error active:scale-95 sm:h-8 sm:w-8"
        >
          <Trash2 className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}
