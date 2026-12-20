import { FILTERS } from '../utils/taskUtils';

export default function TaskFilters({ activeFilter, onFilterChange, counts }) {
  const tabs = [
    { id: FILTERS.ALL, label: 'All', count: counts.total },
    { id: FILTERS.PENDING, label: 'Pending', count: counts.pending },
    { id: FILTERS.COMPLETED, label: 'Completed', count: counts.completed },
  ];

  return (
    <div
      role="tablist"
      aria-label="Filter tasks"
      className="inline-flex w-full items-center gap-1 rounded-xl border border-border-subtle bg-white p-1 shadow-card sm:w-auto"
    >
      {tabs.map((tab) => {
        const isActive = activeFilter === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`filter-tab-${tab.id}`}
            aria-selected={isActive}
            aria-controls="task-list-panel"
            onClick={() => onFilterChange(tab.id)}
            className={`focus-ring inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-[13px] font-medium transition-all duration-150 sm:flex-initial sm:py-1.5 ${
              isActive
                ? 'bg-indigo-primary text-white shadow-sm shadow-indigo-500/25'
                : 'text-ink-secondary hover:bg-page hover:text-ink-primary'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none font-semibold tabular-nums transition-colors duration-150 ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-lavender-soft text-indigo-primary'
              }`}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
