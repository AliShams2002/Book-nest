import { ArrowRight } from 'lucide-react';

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  linkText?: string;
};

const SectionHeader = ({
  title,
  subtitle,
  linkText = 'View all',
}: SectionHeaderProps) => {
  return (
    <div className="flex items-end justify-between mb-8">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {subtitle}
          </p>
        )}
      </div>
      <a
        href="#"
        className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:gap-2 transition-all"
      >
        {linkText}
        <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
      </a>
    </div>
  );
};

export default SectionHeader;
