import { z } from "zod";

const orderItemSchema = z
  .object({
    productId: z
      .number()
      .int("Product ID must be an integer")
      .positive("Product ID must be a positive integer"),
    title: z.string().trim().min(1, "Product title is required"),
    price: z
      .number()
      .finite("Price must be a finite number")
      .nonnegative("Price must be non-negative"),
    quantity: z
      .number()
      .int("Quantity must be an integer")
      .min(1, "Quantity must be at least 1"),
    thumbnail: z.string().trim().min(1, "Product thumbnail is required"),
    category: z.string().trim().min(1, "Product category is required"),
  })
  .strict();

const orderCustomerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Full name must be at least 2 characters"),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email("Please provide a valid email address"),
    phone: z
      .string()
      .trim()
      .refine(
        (val) => {
          const digits = val.replace(/\D/g, "");
          return digits.length >= 7 && digits.length <= 15;
        },
        { message: "Please provide a valid phone number (7–15 digits)" }
      ),
  })
  .strict();

const orderShippingAddressSchema = z
  .object({
    street: z
      .string()
      .trim()
      .min(3, "Street address is required for delivery"),
    apartment: z.string().trim().optional(),
    city: z.string().trim().min(2, "City is required"),
    state: z.string().trim().min(2, "State or governorate is required"),
    postalCode: z.string().trim().min(3, "Postal code is required"),
  })
  .strict();

export const createOrderSchema = z
  .object({
    items: z
      .array(orderItemSchema)
      .min(1, "Order must contain at least one item"),
    customer: orderCustomerSchema,
    shippingAddress: orderShippingAddressSchema,
    paymentMethod: z.enum(["cod", "card"]),
    cardLast4: z
      .string()
      .trim()
      .regex(/^\d{4}$/, "cardLast4 must be 4 digits")
      .optional(),
    orderNotes: z.string().trim().max(500).optional(),
  })
  .strict();

export const getOrdersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type GetOrdersQuery = z.infer<typeof getOrdersQuerySchema>;
