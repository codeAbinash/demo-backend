import { z } from "zod";

export const entryTypeSchema = z.enum(["Movie", "TV Show"]);

export const createEntrySchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  type: entryTypeSchema,
  director: z
    .string()
    .min(1, "Director is required")
    .max(255, "Director name is too long"),
  budget: z.number().int().positive("Budget must be a positive number"),
  location: z
    .string()
    .min(1, "Location is required")
    .max(255, "Location is too long"),
  duration: z.number().int().positive("Duration must be a positive number"),
  year: z
    .number()
    .int()
    .min(1888, "Year must be at least 1888")
    .max(new Date().getFullYear() + 5, "Year is too far in the future"),
});

export const updateEntrySchema = z.object({
  title: z.string().min(1).max(255).optional(),
  type: entryTypeSchema.optional(),
  director: z.string().min(1).max(255).optional(),
  budget: z.number().int().positive().optional(),
  location: z.string().min(1).max(255).optional(),
  duration: z.number().int().positive().optional(),
  year: z
    .number()
    .int()
    .min(1888)
    .max(new Date().getFullYear() + 5)
    .optional(),
});

export const paginationSchema = z.object({
  page: z
    .string()
    .optional()
    .default("1")
    .transform(Number)
    .pipe(z.number().int().positive()),
  limit: z
    .string()
    .optional()
    .default("10")
    .transform(Number)
    .pipe(z.number().int().positive().max(100)),
});

export const searchSchema = z.object({
  query: z.string().min(1, "Search query is required"),
  page: z
    .string()
    .optional()
    .default("1")
    .transform(Number)
    .pipe(z.number().int().positive()),
  limit: z
    .string()
    .optional()
    .default("10")
    .transform(Number)
    .pipe(z.number().int().positive().max(100)),
});

export type CreateEntryInput = z.infer<typeof createEntrySchema>;
export type UpdateEntryInput = z.infer<typeof updateEntrySchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
export type SearchInput = z.infer<typeof searchSchema>;
