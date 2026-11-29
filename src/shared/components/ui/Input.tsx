const baseClassname =
  'rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent';

type InputProps = {
  type: string;
  className?: string;
};

const Input = ({ type, className = baseClassname, ...props }: InputProps) => {
  return <input {...props} type={type} className={className} />;
};

export default Input;
