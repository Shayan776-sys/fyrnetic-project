'use client';

import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'id'> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, ...props },
  ref,
) {
  const inputId = useId();

  return (
    <div className="relative">
      <input
        ref={ref}
        id={inputId}
        placeholder=" "
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={cn(
          'peer border-border bg-surface text-foreground focus:border-accent focus-visible:ring-accent focus-visible:ring-offset-background rounded-scale-xs w-full border px-4 pt-6 pb-2.5 placeholder-transparent transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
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
