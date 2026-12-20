import TaskCard from './TaskCard';
import EmptyState from './EmptyState';

export default function TaskList({
  tasks,
  removingId,
  activeFilter,
  hasAnyTasks,
  onToggle,
  onEdit,
  onDelete,
  onAddTask,
  onShowAll,
}) {
  return (
    <div
      id="task-list-panel"
      role="tabpanel"
      aria-labelledby={`filter-tab-${activeFilter}`}
    >
      {tasks.length === 0 ? (
        <EmptyState
          activeFilter={activeFilter}
          hasAnyTasks={hasAnyTasks}
          onAddTask={onAddTask}
          onShowAll={onShowAll}
        />
      ) : (
        <ul className="space-y-2.5 sm:space-y-3" aria-label="Tasks">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              isRemoving={removingId === task.id}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
