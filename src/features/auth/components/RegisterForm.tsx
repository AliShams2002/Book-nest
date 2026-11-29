import React, { useState } from 'react';
import { useRegister } from '../hooks/useAuth';
import { useForm } from 'react-hook-form';
import { RegisterInput, registerSchema } from '../schemas/auth.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import InputField from './InputField';
import {
  CircleCheck,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MoveRight,
  User,
} from 'lucide-react';
import Button from '@/shared/components/ui/Button';

/* ---------------------------------- PasswordStrength --------------------------------- */
function PasswordStrength({ password }: { password: string }) {
  const score = (() => {
    let s = 0;
    if (password.length >= 8) s++;
    if (/[A-Z]/.test(password)) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s;
  })();

  const levels = [
    { label: 'Too weak', color: 'bg-rose-500', text: 'text-rose-500' },
    { label: 'Weak', color: 'bg-orange-500', text: 'text-orange-500' },
    { label: 'Fair', color: 'bg-amber-500', text: 'text-amber-500' },
    { label: 'Good', color: 'bg-emerald-500', text: 'text-emerald-500' },
    { label: 'Strong', color: 'bg-teal-500', text: 'text-teal-500' },
  ];
  const level = levels[score];

  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i < score ? level.color : 'bg-slate-200 dark:bg-slate-700'
            }`}
          />
        ))}
      </div>
      <p className={`text-[11px] font-medium ${level.text}`}>{level.label}</p>
    </div>
  );
}

/* ---------------------------------- RegisterForm --------------------------------- */
const RegisterForm = ({ onSwitch }: { onSwitch: () => void }) => {
  const registerUser = useRegister();
  const [showPw, setShowPw] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      agree: false as unknown as true,
    },
  });

  const password = watch('password');

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Create your account
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Join BookNest and start building your library
        </p>
      </div>

      <form
        onSubmit={handleSubmit((data) => registerUser.mutate(data))}
        className="space-y-4"
      >
        <InputField
          label="Full Name"
          placeholder="John Doe"
          error={errors.name?.message}
          icon={<User className="w-4 h-4" />}
          {...register('name')}
        />

        <InputField
          label="Email Address"
          type="email"
          placeholder="john@example.com"
          error={errors.email?.message}
          icon={<Mail className="w-4 h-4" />}
          {...register('email')}
        />

        <div>
          <InputField
            label="Password"
            type={showPw ? 'text' : 'password'}
            placeholder="At least 8 characters"
            error={errors.password?.message}
            icon={<Lock className="w-4 h-4" />}
            rightSlot={
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
              >
                {showPw ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            }
            {...register('password')}
          />
          <PasswordStrength password={password} />
        </div>

        <InputField
          label="Confirm Password"
          type="password"
          placeholder="Re-enter your password"
          error={errors.confirmPassword?.message}
          icon={<CircleCheck className="w-4 h-4" />}
          {...register('confirmPassword')}
        />

        <div>
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="mt-0.5 w-4 h-4 rounded text-emerald-500 focus:ring-emerald-500 border-slate-300 dark:border-slate-600 dark:bg-slate-700"
              {...register('agree')}
            />
            <span className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              I agree to the{' '}
              <a
                href="#"
                className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                Terms of Service
              </a>{' '}
              and{' '}
              <a
                href="#"
                className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                Privacy Policy
              </a>
            </span>
          </label>
          {errors.agree && (
            <p className="text-xs text-rose-500 mt-1">{errors.agree.message}</p>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          fullWidth={true}
          rightIcon={<MoveRight className="w-4 h-4" />}
          loading={registerUser.isPending}
          className="px-6 py-3.5 cursor-pointer"
        >
          {registerUser.isPending ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>

      <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
        Already have an account?{' '}
        <button
          onClick={onSwitch}
          className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
        >
          Sign in
        </button>
      </p>
    </div>
  );
};

export default RegisterForm;
