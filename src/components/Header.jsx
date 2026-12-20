import { CheckSquare, Calendar } from 'lucide-react';
import { formatHeaderDate } from '../utils/taskUtils';

export default function Header() {
  const now = new Date();
  const todayLabel = formatHeaderDate(now);
  const localIsoDate = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');

  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[820px] items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div
            className="banner-gradient flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm shadow-indigo-500/20"
            aria-hidden="true"
          >
            <CheckSquare className="h-[19px] w-[19px]" strokeWidth={2.2} />
          </div>
          <span className="font-heading text-[1.125rem] font-bold tracking-tight text-ink-primary">
            Taskora
          </span>
        </div>

        <div
          className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-page px-3 py-1.5 text-xs font-medium text-ink-secondary sm:text-[13px]"
          aria-label={`Today is ${todayLabel}`}
        >
          <Calendar className="h-3.5 w-3.5 text-indigo-primary" aria-hidden="true" />
          <time dateTime={localIsoDate}>{todayLabel}</time>
        </div>
      </div>
    </header>
  );
}
