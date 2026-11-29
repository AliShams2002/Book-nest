import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z
    .string()
    .min(6, 'The password must be at least 6 characters long'),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, 'Enter full name'),
    email: z.string().email('Enter a valid email'),
    password: z
      .string()
      .min(8, 'The password is at least 8 characters long')
      .regex(/[A-Z]/, 'At least one uppercase letter')
      .regex(/[0-9]/, 'At least one'),
    confirmPassword: z.string(),
    agree: z.literal(true, {
      errorMap: () => ({ message: 'Acceptance of the rules is mandatory.' }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'The password and its confirmation do not match',
    path: ['confirmPassword'],
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
