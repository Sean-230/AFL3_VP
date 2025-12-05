import { z, ZodType } from "zod";

export class CustomerValidation {
  static readonly CREATE: ZodType = z.object({
    name: z.string().min(1, "Name is required").max(100),
    phoneNumber: z.string().min(1, "Phone number is required").max(20),
  });

  static readonly UPDATE_NAME: ZodType = z.object({
    name: z.string().min(1, "Name is required").max(100),
  });

  static readonly UPDATE_PHONE: ZodType = z.object({
    phoneNumber: z.string().min(1, "Phone number is required").max(20),
  });

  static readonly UPDATE: ZodType = z.object({
    name: z.string().min(1, "Name is required").max(100).optional(),
    phoneNumber: z.string().min(1, "Phone number is required").max(20).optional(),
  });
}
