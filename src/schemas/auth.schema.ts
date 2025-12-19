import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    name: z.string().min(3, "Nama minimal 3 karakter"),
    slug: z.string().min(3).regex(/^[a-z0-9-]+$/, "Slug hanya boleh huruf kecil, angka, dan strip"),
    email: z.string().email("Format email salah"),
    password: z.string().min(6, "Password minimal 6 karakter"),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string(),
  }),
});