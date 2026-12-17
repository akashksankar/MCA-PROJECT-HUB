import { ArrowRight } from 'lucide-react';

interface SectionDividerProps {
  label: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function SectionDivider({ label, actionLabel, onAction }: SectionDividerProps) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <span className="text-xs font-semibold tracking-wide text-[#222225] dark:text-[#F2F3F5] whitespace-nowrap shrink-0">
        {label}
      </span>
      <div className="h-px flex-1 bg-[#222225]/20 dark:bg-[#F2F3F5]/20" aria-hidden="true" />
      {onAction ? (
        <button
          type="button"
          onClick={onAction}
          aria-label={actionLabel || `Explore ${label}`}
          className="group inline-flex items-center gap-2 text-xs font-medium text-[#56585E] dark:text-[#A1A5B0] hover:text-[#222225] dark:hover:text-[#F2F3F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {actionLabel && <span>{actionLabel}</span>}
          <span className="w-7 h-7 rounded-full border border-[#222225]/40 dark:border-[#F2F3F5]/40 flex items-center justify-center group-hover:bg-[#F5AF19] group-hover:border-[#F5AF19] group-hover:text-[#1C1C1E] transition-colors">
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </button>
      ) : (
        <span
          className="w-7 h-7 rounded-full border border-[#222225]/30 dark:border-[#F2F3F5]/30 flex items-center justify-center text-[#222225] dark:text-[#F2F3F5] shrink-0"
          aria-hidden="true"
        >
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      )}
    </div>
  );
}
