import { z } from 'zod';

export const loginValidate = z
  .object({
    email: z.string().email().trim().toLowerCase(),
    password: z
      .string()
      .min(8, `TOO SHORT PASSWORD`)
      .max(30, `TOO LONG PASSWORD`),
  });

export const registerUser = z
  .object({
    email: z.string().email().trim().toLowerCase(),
    full_name: z
      .string()
      .min(8, `TOO SHORT FOR A NAME`)
      .max(50, `TOO LONG FOR A NAME`)
      .trim()
      .regex(/^[a-zA-Z\s]+$/, 'Name must contain only letters and spaces'),
    address: z
      .string()
      .min(30, 'Adress too short')
      .max(50, 'Address too long')
      .trim()
      .regex(/^[a-zA-Z\s]+$/, 'Address must contain only letters and spaces'),
    phone_number: z
      .string()
      .regex(/^\+\d{10,15}$/, 'Invalid phone number'),
    location: z
      .string()
      .min(10, 'LOCATION Too short')
      .max(50, 'LOCATION Too long')
      .trim(),
    role: z.enum(['client'])
  });

  export const updateUser = z
  .object({
    email: z.string().email().trim().toLowerCase().optional(),
    full_name: z
      .string()
      .min(8, `TOO SHORT FOR A NAME`)
      .max(50, `TOO LONG FOR A NAME`)
      .trim()
      .regex(/^[a-zA-Z\s]+$/, 'Name must contain only letters and spaces').optional(),
    address: z
      .string()
      .min(30, 'Adress too short')
      .max(50, 'Address too long')
      .trim()
      .regex(/^[a-zA-Z\s]+$/, 'Address must contain only letters and spaces').optional(),
    phone_number: z
      .string()
      .regex(/^\+\d{10,15}$/, 'Invalid phone number')
      .optional(),
    location: z
      .string()
      .min(10, 'LOCATION Too short')
      .max(50, 'LOCATION Too long')
      .trim().optional(),
  }); 

  