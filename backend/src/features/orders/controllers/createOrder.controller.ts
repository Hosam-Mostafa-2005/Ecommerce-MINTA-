import type { NextFunction, Request, Response } from "express";
import { createOrderSchema } from "../schemas/order.schema.js";
import { createOrderForUser } from "../services/order.service.js";

export async function createOrderController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    const parsed = createOrderSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Invalid order payload",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const order = await createOrderForUser(userId, parsed.data);
    if (!order) {
      res.status(404).json({
        success: false,
        message: "Authenticated user account not found",
      });
      return;
    }

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: {
        order,
      },
    });
  } catch (error) {
    next(error);
  }
}
