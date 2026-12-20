import { useState, useEffect, useRef } from 'react';
import { X, AlertCircle } from 'lucide-react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function TaskModal({ mode, initialTask, onClose, onSave }) {
  const isEditMode = mode === 'edit';
  const [title, setTitle] = useState(isEditMode && initialTask ? initialTask.title : '');
  const [description, setDescription] = useState(
    isEditMode && initialTask ? initialTask.description : ''
  );
  const [error, setError] = useState('');

  const dialogRef = useRef(null);
  const titleInputRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    previousFocusRef.current = document.activeElement;

    const frameId = requestAnimationFrame(() => {
      titleInputRef.current?.focus();
    });

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      cancelAnimationFrame(frameId);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Please enter a task title.');
      titleInputRef.current?.focus();
      return;
    }

    onSave({
      title: trimmedTitle,
      description: description.trim(),
    });
  };

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
        aria-describedby="task-modal-desc"
        className="animate-modal-in w-full max-w-md overflow-hidden rounded-2xl border border-border-subtle bg-card shadow-modal"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-5 py-4 sm:px-6">
          <div>
            <h2
              id="task-modal-title"
              className="font-heading text-lg font-bold text-ink-primary"
            >
              {isEditMode ? 'Edit Task' : 'Add Task'}
            </h2>
            <p id="task-modal-desc" className="mt-0.5 text-[13px] text-ink-secondary">
              {isEditMode
                ? 'Update your task details below.'
                : 'Capture what you need to get done.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="focus-ring flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-secondary transition-colors duration-150 hover:bg-page hover:text-ink-primary"
          >
            <X className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 px-5 py-5 sm:px-6">
          <div>
            <label
              htmlFor="task-title-input"
              className="block text-[13px] font-medium text-ink-primary"
            >
              Task Title <span className="text-error" aria-hidden="true">*</span>
            </label>
            <input
              ref={titleInputRef}
              id="task-title-input"
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. Review project proposal"
              maxLength={120}
              required
              aria-required="true"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'task-title-error' : undefined}
              className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-slate-400 transition-all duration-150 outline-none focus:ring-3 ${
                error
                  ? 'border-error focus:border-error focus:ring-error/15'
                  : 'border-border-subtle focus:border-indigo-primary focus:ring-indigo-primary/15'
              }`}
            />
            {error && (
              <p
                id="task-title-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-error"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="task-description-input"
                className="block text-[13px] font-medium text-ink-primary"
              >
                Description
              </label>
              <span className="text-xs text-ink-secondary">Optional</span>
            </div>
            <textarea
              id="task-description-input"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Add helpful notes or context..."
              rows={3}
              maxLength={400}
              className="mt-1.5 w-full resize-none rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm leading-relaxed text-ink-primary placeholder:text-slate-400 transition-all duration-150 outline-none focus:border-indigo-primary focus:ring-3 focus:ring-indigo-primary/15"
            />
          </div>

          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end sm:gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="focus-ring inline-flex h-10 items-center justify-center rounded-xl border border-border-subtle bg-white px-4 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-page active:scale-[0.98]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="focus-ring inline-flex h-10 items-center justify-center rounded-xl bg-indigo-primary px-5 text-sm font-medium text-white shadow-sm shadow-indigo-500/20 transition-all duration-150 hover:bg-indigo-hover active:scale-[0.98]"
            >
              {isEditMode ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
