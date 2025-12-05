import { z, ZodType } from "zod";

export class RestaurantValidation {
  static readonly CREATE: ZodType = z.object({
    name: z.string().min(1, "Name is required").max(100),
    description: z.string().max(500).optional(),
    isOpen: z.boolean().optional(),
  });

  static readonly UPDATE_NAME: ZodType = z.object({
    name: z.string().min(1, "Name is required").max(100),
  });

  static readonly UPDATE_DESCRIPTION: ZodType = z.object({
    description: z.string().max(500).optional(),
  });

  static readonly UPDATE_STATUS: ZodType = z.object({
    isOpen: z.boolean(),
  });

  static readonly UPDATE: ZodType = z.object({
    name: z.string().min(1, "Name is required").max(100).optional(),
    description: z.string().max(500).optional(),
    isOpen: z.boolean().optional(),
  });
}
