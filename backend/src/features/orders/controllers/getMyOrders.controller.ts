import type { NextFunction, Request, Response } from "express";
import { getOrdersQuerySchema } from "../schemas/order.schema.js";
import { getOrdersForUser } from "../services/order.service.js";

export async function getMyOrdersController(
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

    const parsedQuery = getOrdersQuerySchema.safeParse(req.query);
    if (!parsedQuery.success) {
      res.status(400).json({
        success: false,
        message: "Invalid pagination parameters",
        errors: parsedQuery.error.flatten().fieldErrors,
      });
      return;
    }

    const result = await getOrdersForUser(userId, parsedQuery.data);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}
