import { cn } from '@/lib/utils';

export function TechTag({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-block px-2.5 py-1 text-xs font-medium rounded-full',
        'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
        'border border-blue-100 dark:border-blue-800/50',
        className,
      )}
    >
      {label}
    </span>
  );
}
