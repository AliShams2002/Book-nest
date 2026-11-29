import Input from '@/shared/components/ui/Input';
import React from 'react';

const InputField = ({
  label,
  type = 'text',
  error,
  icon,
  rightSlot,
  ...props
}: {
  label: string;
  type?: string;
  error?: string;
  icon?: React.ReactNode;
  rightSlot?: React.ReactNode;
} & React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
        {label}
      </label>
      <div className="relative">
        {icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </span>
        )}
        <Input
          {...props}
          type={type}
          className={`w-full ${icon ? 'pl-11' : 'pl-4'} ${
            rightSlot ? 'pr-11' : 'pr-4'
          } py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
            error
              ? 'border-rose-400 dark:border-rose-500 focus:ring-rose-500'
              : 'border-slate-200 dark:border-slate-700 focus:ring-emerald-500 focus:border-transparent'
          }`}
        />
        {rightSlot && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightSlot}
          </span>
        )}
      </div>
      {error && <p className="text-xs text-rose-500 mt-1">{error}</p>}
    </div>
  );
};

export default InputField;
