import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { Plus } from 'lucide-react';
import Header from './components/Header';
import WelcomeBanner from './components/WelcomeBanner';
import TaskStats from './components/TaskStats';
import TaskFilters from './components/TaskFilters';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';
import DeleteConfirmation from './components/DeleteConfirmation';
import Toast from './components/Toast';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  STORAGE_KEY,
  FILTERS,
  generateTaskId,
  sanitizeTasks,
  calculateTaskStats,
  filterTasks,
} from './utils/taskUtils';

const EMPTY_TASKS = [];
const TOAST_DURATION_MS = 3200;
const REMOVE_ANIMATION_MS = 180;

export default function App() {
  const [tasks, setTasks] = useLocalStorage(STORAGE_KEY, EMPTY_TASKS, sanitizeTasks);
  const [activeFilter, setActiveFilter] = useState(FILTERS.ALL);

  // Shared modal state for both creating and editing tasks
  const [modalState, setModalState] = useState({
    isOpen: false,
    mode: 'add',
    task: null,
  });

  // Delete confirmation dialog state
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [removingId, setRemovingId] = useState(null);

  // Toast notification state
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const removeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(toastTimerRef.current);
      clearTimeout(removeTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message, variant = 'success') => {
    clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, variant });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, TOAST_DURATION_MS);
  }, []);

  const dismissToast = useCallback(() => {
    clearTimeout(toastTimerRef.current);
    setToast(null);
  }, []);

  const stats = useMemo(() => calculateTaskStats(tasks), [tasks]);
  const visibleTasks = useMemo(
    () => filterTasks(tasks, activeFilter),
    [tasks, activeFilter]
  );

  const openAddModal = useCallback(() => {
    setModalState({ isOpen: true, mode: 'add', task: null });
  }, []);

  const openEditModal = useCallback((task) => {
    setModalState({ isOpen: true, mode: 'edit', task });
  }, []);

  const closeTaskModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleSaveTask = useCallback(
    ({ title, description }) => {
      if (modalState.mode === 'edit' && modalState.task) {
        const targetId = modalState.task.id;
        setTasks((prev) =>
          prev.map((task) =>
            task.id === targetId ? { ...task, title, description } : task
          )
        );
        closeTaskModal();
        showToast('Task updated.');
        return;
      }

      const newTask = {
        id: generateTaskId(),
        title,
        description,
        completed: false,
        createdAt: new Date().toISOString(),
      };

      setTasks((prev) => [newTask, ...prev]);

      // Ensure the newly created task is immediately visible
      if (activeFilter === FILTERS.COMPLETED) {
        setActiveFilter(FILTERS.ALL);
      }

      closeTaskModal();
      showToast('Task added successfully.');
    },
    [modalState, setTasks, activeFilter, closeTaskModal, showToast]
  );

  const handleToggleTask = useCallback(
    (taskId) => {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === taskId ? { ...task, completed: !task.completed } : task
        )
      );
    },
    [setTasks]
  );

  const requestDeleteTask = useCallback((task) => {
    setTaskToDelete(task);
  }, []);

  const cancelDeleteTask = useCallback(() => {
    setTaskToDelete(null);
  }, []);

  const confirmDeleteTask = useCallback(() => {
    if (!taskToDelete) return;
    const targetId = taskToDelete.id;
    setTaskToDelete(null);
    setRemovingId(targetId);

    clearTimeout(removeTimerRef.current);
    removeTimerRef.current = setTimeout(() => {
      setTasks((prev) => prev.filter((task) => task.id !== targetId));
      setRemovingId(null);
      showToast('Task deleted.', 'neutral');
    }, REMOVE_ANIMATION_MS);
  }, [taskToDelete, setTasks, showToast]);

  return (
    <div className="min-h-screen bg-page text-ink-primary">
      <Header />

      <main className="mx-auto max-w-[820px] space-y-6 px-4 pt-6 pb-16 sm:space-y-7 sm:px-6 sm:pt-8">
        <WelcomeBanner />

        <TaskStats stats={stats} />

        <section aria-labelledby="tasks-heading" className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2
                id="tasks-heading"
                className="font-heading text-xl font-bold text-ink-primary"
              >
                My Tasks
              </h2>
            </div>

            <button
              type="button"
              onClick={openAddModal}
              className="focus-ring inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-primary px-4 text-sm font-medium text-white shadow-sm shadow-indigo-500/25 transition-all duration-150 hover:bg-indigo-hover active:scale-[0.98] sm:w-auto"
            >
              <Plus className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
              <span>Add Task</span>
            </button>
          </div>

          <div className="flex items-center justify-between">
            <TaskFilters
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              counts={stats}
            />
          </div>

          <TaskList
            tasks={visibleTasks}
            removingId={removingId}
            activeFilter={activeFilter}
            hasAnyTasks={tasks.length > 0}
            onToggle={handleToggleTask}
            onEdit={openEditModal}
            onDelete={requestDeleteTask}
            onAddTask={openAddModal}
            onShowAll={() => setActiveFilter(FILTERS.ALL)}
          />
        </section>
      </main>

      {modalState.isOpen && (
        <TaskModal
          key={modalState.task?.id ?? 'new-task'}
          mode={modalState.mode}
          initialTask={modalState.task}
          onClose={closeTaskModal}
          onSave={handleSaveTask}
        />
      )}

      {taskToDelete && (
        <DeleteConfirmation
          task={taskToDelete}
          onCancel={cancelDeleteTask}
          onConfirm={confirmDeleteTask}
        />
      )}

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
