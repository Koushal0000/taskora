import { useEffect, useRef } from 'react';
import { Trash2 } from 'lucide-react';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function DeleteConfirmation({ task, onCancel, onConfirm }) {
  const dialogRef = useRef(null);
  const cancelBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    previousFocusRef.current = document.activeElement;
    const frameId = requestAnimationFrame(() => {
      cancelBtnRef.current?.focus();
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
        onCancel();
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
  }, [onCancel]);

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onCancel();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-desc"
        className="animate-modal-in w-full max-w-sm rounded-2xl border border-border-subtle bg-card p-6 shadow-modal"
      >
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-error"
          aria-hidden="true"
        >
          <Trash2 className="h-5 w-5" strokeWidth={2} />
        </div>

        <h2
          id="delete-dialog-title"
          className="font-heading mt-4 text-lg font-bold text-ink-primary"
        >
          Delete task?
        </h2>
        <p
          id="delete-dialog-desc"
          className="mt-1.5 text-sm leading-relaxed text-ink-secondary"
        >
          Are you sure you want to delete{' '}
          <span className="font-medium text-ink-primary">&ldquo;{task.title}&rdquo;</span>?
          This action cannot be undone.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-2.5">
          <button
            ref={cancelBtnRef}
            type="button"
            onClick={onCancel}
            className="focus-ring inline-flex h-10 items-center justify-center rounded-xl border border-border-subtle bg-white px-4 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-page active:scale-[0.98]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="focus-ring inline-flex h-10 items-center justify-center rounded-xl bg-error px-4 text-sm font-medium text-white shadow-sm shadow-red-500/20 transition-all duration-150 hover:bg-red-600 active:scale-[0.98]"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
