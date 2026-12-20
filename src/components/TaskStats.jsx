import { Layers, Clock, CheckCircle2 } from 'lucide-react';

export default function TaskStats({ stats }) {
  const { total, pending, completed, completionRate } = stats;

  const cards = [
    {
      label: 'Total Tasks',
      value: total,
      icon: Layers,
      iconWrap: 'bg-lavender-soft text-indigo-primary',
    },
    {
      label: 'Pending Tasks',
      value: pending,
      icon: Clock,
      iconWrap: 'bg-violet-50 text-violet-rich',
    },
    {
      label: 'Completed Tasks',
      value: completed,
      icon: CheckCircle2,
      iconWrap: 'bg-emerald-50 text-success',
    },
  ];

  return (
    <section aria-label="Task overview" className="space-y-3.5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {cards.map(({ label, value, icon: Icon, iconWrap }) => (
          <div
            key={label}
            className="flex items-center gap-3.5 rounded-2xl border border-border-subtle bg-card px-4 py-4 shadow-card transition-shadow duration-200 hover:shadow-card-hover sm:px-5"
          >
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconWrap}`}
              aria-hidden="true"
            >
              <Icon className="h-5 w-5" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-ink-secondary">{label}</p>
              <p className="font-heading mt-0.5 text-2xl leading-none font-bold tabular-nums text-ink-primary">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Compact completion progress indicator */}
      <div className="rounded-2xl border border-border-subtle bg-card px-4 py-3.5 shadow-card sm:px-5">
        <div className="flex items-center justify-between gap-4 text-[13px]">
          <span className="font-medium text-ink-secondary">Completion progress</span>
          <span className="font-semibold tabular-nums text-ink-primary">
            {completionRate}%
          </span>
        </div>
        <div
          className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-lavender-soft"
          role="progressbar"
          aria-label="Task completion progress"
          aria-valuenow={completionRate}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="banner-gradient h-full rounded-full transition-[width] duration-300 ease-out"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
    </section>
  );
}
