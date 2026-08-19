import { z } from 'zod';

export const emailSchema = z.string().email('Invalid email address');
export const usernameSchema = z.string()
  .min(3, 'Username must be at least 3 characters')
  .max(30, 'Username must be at most 30 characters')
  .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores');

export const passwordSchema = z.string()
  .min(6, 'Password must be at least 6 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number');

export const fullNameSchema = z.string()
  .min(2, 'Full name must be at least 2 characters')
  .max(50, 'Full name must be at most 50 characters');

export const bioSchema = z.string()
  .max(300, 'Bio must be at most 300 characters')
  .optional();

export const urlSchema = z.string().url('Invalid URL').optional().nullable();

export const validateEmail = (email: string) => emailSchema.safeParse(email);
export const validateUsername = (username: string) => usernameSchema.safeParse(username);
export const validatePassword = (password: string) => passwordSchema.safeParse(password);
export const validateFullName = (fullName: string) => fullNameSchema.safeParse(fullName);

export const loginSchema = z.object({
  emailOrUsername: z.string().min(1, 'Email or username is required'),
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = z.object({
  email: emailSchema,
  username: usernameSchema,
  password: passwordSchema,
  fullName: fullNameSchema,
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
