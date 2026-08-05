'use client';

import { forwardRef, useId, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface TextAreaProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'className' | 'id'
> {
  label: string;
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, error, rows = 5, ...props },
  ref,
) {
  const inputId = useId();

  return (
    <div className="relative">
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        placeholder=" "
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={cn(
          'peer border-border text-foreground rounded-scale-xs w-full resize-none border bg-transparent px-4 pt-6 pb-2.5 placeholder-transparent shadow-[0_1px_3px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-white/30 focus:border-accent focus:shadow-[0_0_0_4px_rgba(var(--accent-rgb),0.12)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-red-500/70',
        )}
        {...props}
      />
      <label
        htmlFor={inputId}
        className="text-muted peer-focus:text-accent pointer-events-none absolute top-4 left-4 text-sm transition-all duration-150 peer-focus:top-2 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
      {error && (
        <p id={`${inputId}-error`} className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
});
