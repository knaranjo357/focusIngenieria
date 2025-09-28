import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'success' | 'warning' | 'destructive';
}

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    const variants = {
      default: "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100",
      secondary: "bg-cyan-100 text-cyan-900 dark:bg-cyan-900 dark:text-cyan-100",
      success: "bg-green-100 text-green-900 dark:bg-green-900 dark:text-green-100",
      warning: "bg-orange-100 text-orange-900 dark:bg-orange-900 dark:text-orange-100",
      destructive: "bg-red-100 text-red-900 dark:bg-red-900 dark:text-red-100"
    };

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";