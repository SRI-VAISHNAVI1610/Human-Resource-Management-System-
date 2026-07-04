import * as React from "react"
import { cn } from "../../lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'outline' | 'purple';
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2",
        {
          'border-transparent bg-slate-900 text-slate-50 hover:bg-slate-900/80 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/80': variant === 'default',
          'border-transparent bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400': variant === 'success',
          'border-transparent bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400': variant === 'warning',
          'border-transparent bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400': variant === 'danger',
          'text-slate-950 dark:text-slate-50': variant === 'outline',
          'border-transparent bg-brand-100 text-brand-800 dark:bg-brand-900/30 dark:text-brand-400': variant === 'purple',
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
