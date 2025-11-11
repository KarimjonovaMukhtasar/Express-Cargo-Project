import {z} from "zod"

export const loginValidate = z
  .object({
    email: z.string().email().trim().toLowerCase(),
    password: z
      .string()
      .min(8, `TOO SHORT PASSWORD`)
      .max(30, `TOO LONG PASSWORD`),
  });

export const adminValidate = z
  .object({
    email: z.string().email().trim().toLowerCase(),
    password: z
      .string()
      .min(8, `TOO SHORT PASSWORD`)
      .max(30, `TOO LONG PASSWORD`)
      .trim(),
    full_name: z
      .string()
      .min(2, 'Name too short')
      .max(50, 'Name too long')
      .trim()
      .regex(/^[a-zA-Z\s]+$/, 'Name must contain only letters and spaces'),
    user_name: z
      .string()
      .min(2, 'Name too short')
      .max(50, 'Name too long')
      .trim(),
    phone: z
      .string()
      .regex(/^\+\d{10,15}$/, 'Invalid phone number'),
    role: z.enum(['admin']),
    tg_link: z
      .string()
      .min(5, 'TG USERNAME IS TOO SHORT')
      .max(50, 'TG USERNAME IS TOO LONG')
      .trim(),
    is_creator: z.boolean(),
    is_active: z.boolean,
    description: z.string().trim()
  });

   export const updateAdmin = z
  .object({
    email: z.string().email().trim().toLowerCase().optional(),
    password: z
      .string()
      .min(8, `TOO SHORT PASSWORD`)
      .max(30, `TOO LONG PASSWORD`)
      .trim().optional(),
    full_name: z
      .string()
      .min(2, 'Name too short')
      .max(50, 'Name too long')
      .trim()
      .regex(/^[a-zA-Z\s]+$/, 'Name must contain only letters and spaces').optional(),
    user_name: z
      .string()
      .min(2, 'Name too short')
      .max(50, 'Name too long')
      .trim().optional(),
    phone: z
      .string()
      .regex(/^\+\d{10,15}$/, 'Invalid phone number').optional(),
    tg_link: z
      .string()
      .min(5, 'TG USERNAME IS TOO SHORT')
      .max(50, 'TG USERNAME IS TOO LONG')
      .trim().optional(),
    is_creator: z.boolean().optional(),
    is_active: z.boolean().optional(),
    description: z.string().trim().optional()
  });

