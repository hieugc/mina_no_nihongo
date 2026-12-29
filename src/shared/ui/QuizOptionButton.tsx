import { CheckCircle2, XCircle } from 'lucide-react';
import { QuizOption } from '../types/minna';

interface QuizOptionButtonProps {
  option: QuizOption;
  state: 'default' | 'selected' | 'correct' | 'wrong';
  disabled?: boolean;
  compact?: boolean;
  onSelect: () => void;
}

export function QuizOptionButton({
  option,
  state,
  disabled = false,
  compact = false,
  onSelect,
}: QuizOptionButtonProps) {
  const styleByState: Record<QuizOptionButtonProps['state'], string> = {
    default:
      'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[#AD0A25]/40',
    selected:
      'border-[#AD0A25] bg-[#AD0A25]/10 text-[#AD0A25] dark:text-[#F49AA9]',
    correct:
      'border-[#15803D] bg-[#DCFCE7] text-[#14532D] dark:bg-emerald-950/50 dark:text-emerald-200',
    wrong:
      'border-[#BA1A1A] bg-[#FEE2E2] text-[#7F1D1D] dark:bg-red-950/50 dark:text-red-200',
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onSelect}
      className={`flex items-center justify-between gap-2 rounded-lg border text-left font-medium transition-colors ${
        compact ? 'px-3 py-2 text-xs' : 'px-4 py-3 text-sm'
      } ${styleByState[state]}`}
    >
      <span>
        <strong className={`${compact ? 'mr-1.5' : 'mr-2'} font-mono`}>{option.id}.</strong>
        {option.text}
      </span>
      {state === 'correct' && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803D]" />}
      {state === 'wrong' && <XCircle className="h-4 w-4 shrink-0 text-[#BA1A1A]" />}
    </button>
  );
}
