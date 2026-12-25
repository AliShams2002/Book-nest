'use client';

type Props = {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function ToggleFilter({ label, description, checked, onChange }: Props) {
  return (
    <label className="flex items-start gap-2.5 cursor-pointer group">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 w-4 h-4 rounded text-emerald-500 focus:ring-emerald-500 border-slate-300 dark:border-slate-600 dark:bg-slate-700"
      />
      <span className="flex-1">
        <span
          className={`block text-sm transition-colors ${
            checked
              ? 'text-emerald-600 dark:text-emerald-400 font-medium'
              : 'text-slate-600 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400'
          }`}
        >
          {label}
        </span>
        {description && (
          <span className="block text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            {description}
          </span>
        )}
      </span>
    </label>
  );
}
