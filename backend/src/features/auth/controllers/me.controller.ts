import type { NextFunction, Request, Response } from "express";
import { User } from "../../../models/user.model.js";

export async function meController(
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

    const user = await User.findById(userId)
      .select("firstName lastName email")
      .lean();

    if (!user) {
      res.status(401).json({
        success: false,
        message: "Account no longer exists",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: {
        user: {
          id: user._id.toString(),
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
        },
      },
    });
  } catch (error) {
    next(error);
  }
}
