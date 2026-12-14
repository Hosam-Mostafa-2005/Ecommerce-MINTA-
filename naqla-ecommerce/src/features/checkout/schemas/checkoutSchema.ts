import { z } from "zod";

export const checkoutSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Full name must be at least 2 characters."),
    email: z
      .string()
      .trim()
      .min(1, "Email address is required.")
      .email("Please enter a valid email address."),
    phone: z
      .string()
      .trim()
      .min(1, "Phone number is required.")
      .refine(
        (val) => {
          const digits = val.replace(/\D/g, "");
          return digits.length >= 7 && digits.length <= 15;
        },
        { message: "Please enter a valid phone number (7–15 digits)." }
      ),
    street: z
      .string()
      .trim()
      .min(3, "Street address is required for delivery."),
    apartment: z.string().trim().optional(),
    city: z.string().trim().min(2, "City is required."),
    state: z.string().trim().min(2, "State or governorate is required."),
    postalCode: z.string().trim().min(3, "Postal code is required."),
    paymentMethod: z.enum(["cod", "card"]),
    cardholderName: z.string().trim().optional(),
    cardNumber: z.string().trim().optional(),
    cardExpiry: z.string().trim().optional(),
    cardCvv: z.string().trim().optional(),
    orderNotes: z.string().trim().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.paymentMethod !== "card") return;

    if (!data.cardholderName || data.cardholderName.length < 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["cardholderName"],
        message: "Cardholder name is required.",
      });
    }

    const cardDigits = (data.cardNumber ?? "").replace(/\s+/g, "");
    if (!/^\d{13,19}$/.test(cardDigits)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["cardNumber"],
        message: "Enter a valid 13–19 digit simulated card number.",
      });
    }

    const expiryNormalized = (data.cardExpiry ?? "").replace(/\s+/g, "");
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryNormalized)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["cardExpiry"],
        message: "Use MM / YY format (e.g. 09 / 28).",
      });
    }

    if (!/^\d{3,4}$/.test(data.cardCvv ?? "")) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["cardCvv"],
        message: "Enter a 3 or 4 digit CVV.",
      });
    }
  });

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
