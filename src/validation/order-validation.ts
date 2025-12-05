import { z, ZodType } from "zod";

export class OrderValidation {
  static readonly CREATE: ZodType = z.object({
    customerId: z.number().int().positive("Invalid customer ID"),
    restaurantId: z.number().int().positive("Invalid restaurant ID"),
    itemCount: z.number().int().min(1, "Item count must be at least 1"),
  });
}
